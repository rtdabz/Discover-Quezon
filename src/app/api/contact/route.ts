import { createHash } from "node:crypto";
import { z } from "zod";
import sharp from "sharp";
import { MAX_PHOTO_BYTES } from "@/config/contact";

const MAX_BODY_BYTES = MAX_PHOTO_BYTES + 64 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60_000;
const MAX_ATTEMPTS = 5;
const MAX_TRACKED_CLIENTS = 1024;
const attemptsByClient = new Map<string, number>();
let windowEndsAt = 0;

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  submissionType: z.string().trim().min(2).max(80),
  subject: z.string().trim().min(3, "Subject is required").max(180),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  sourceReference: z.string().trim().max(500).optional(),
});

function exceedsRateLimit(request: Request) {
  const client = process.env.VERCEL === "1" && request.headers.get("x-vercel-forwarded-for");
  if (!client) return false;

  const now = Date.now();
  if (now >= windowEndsAt) {
    attemptsByClient.clear();
    windowEndsAt = now + RATE_LIMIT_WINDOW_MS;
  }
  const attempts = attemptsByClient.get(client) ?? 0;
  if (attempts >= MAX_ATTEMPTS || (!attempts && attemptsByClient.size >= MAX_TRACKED_CLIENTS)) {
    return true;
  }
  attemptsByClient.set(client, attempts + 1);
  return false;
}

async function readContactBody(request: Request, multipart: boolean) {
  if (!request.body || Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return null;
  }
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  const reader = request.body.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Response(Buffer.concat(chunks), { headers: request.headers });
  if (!multipart) return { fields: await body.json(), photo: null };

  const form = await body.formData();
  if (form.getAll("photo").length > 1) return null;
  return { fields: Object.fromEntries(form), photo: form.get("photo") };
}

async function preparePhoto(file: File) {
  const image = sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: 50_000_000,
    failOn: "warning",
  });
  const { format, pages } = await image.metadata();
  if (!["jpeg", "png", "webp"].includes(format) || (pages && pages > 1)) return null;

  // Re-encode to remove location metadata and keep the attachment manageable.
  const jpeg = await image
    .rotate()
    .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
    .flatten({ background: "white" })
    .jpeg({ quality: 88 })
    .toBuffer();
  return { filename: "community-photo.jpg", content: jpeg.toString("base64") };
}

async function emailSubmission(
  submission: z.infer<typeof contactSchema>,
  photo: Awaited<ReturnType<typeof preparePhoto>>,
) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_EMAIL?.trim() || "daduborichie.13@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Discover Quezon <onboarding@resend.dev>";
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY for community submissions.");
    return false;
  }

  const body = JSON.stringify({
    from,
    to: [to],
    reply_to: submission.email,
    attachments: photo ? [photo] : undefined,
    subject: `[Discover Quezon] ${submission.subject.replace(/[\r\n]+/g, " ")}`,
    text: [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Submission type: ${submission.submissionType}`,
      ...(submission.sourceReference ? [`Source: ${submission.sourceReference}`] : []),
      "",
      submission.message,
    ].join("\n"),
  });
  const idempotencyKey = createHash("sha256").update(body).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `discover-quezon/contact/${idempotencyKey}`,
      },
      body,
      signal: AbortSignal.timeout(7_000),
    });
    if (response.ok) {
      const { id } = await response.json();
      return typeof id === "string" && id.length > 0;
    }
    console.error("Contact email request failed:", response.status);
  } catch {
    console.error("Contact email request could not be completed.");
  }
  return false;
}

function fail(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const fetchSite = request.headers.get("sec-fetch-site");
  const multipart = contentType === "multipart/form-data";
  if ((!multipart && contentType !== "application/json") || (fetchSite && fetchSite !== "same-origin")) {
    return fail("Please send your update from the contact form.", 400);
  }
  if (exceedsRateLimit(request)) {
    return fail("Too many submissions. Please wait a few minutes and try again.", 429);
  }

  const body = await readContactBody(request, multipart).catch(() => null);
  if (!body) return fail("Check your form and attach at most one photo up to 4 MB.", 400);
  const parsed = contactSchema.safeParse(body.fields);
  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid submission payload.", 400);
  }

  let photo = null;
  if (body.photo !== null) {
    if (!(body.photo instanceof File) || body.photo.size > MAX_PHOTO_BYTES) {
      return fail("Choose one photo up to 4 MB.", 400);
    }
    photo = await preparePhoto(body.photo).catch(() => null);
    if (!photo) return fail("Choose a valid JPG, PNG or WebP photo.", 400);
  }

  if (await emailSubmission(parsed.data, photo)) {
    return Response.json({
      ok: true,
      message: "Thank you! Your update is on its way to Discover Quezon.",
    }, { status: 202 });
  }
  return fail("Your update could not be sent. Please try again later.", 503);
}
