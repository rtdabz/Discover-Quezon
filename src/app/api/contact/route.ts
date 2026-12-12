import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  submissionType: z.string().trim().min(2).max(80),
  subject: z.string().trim().min(3, "Subject is required").max(180),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  sourceReference: z.string().trim().max(500).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid submission payload.",
        },
        { status: 400 }
      );
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission storage is not yet configured (DATABASE_URL is missing). Configure MySQL and run Prisma migrations to enable live submissions.",
        },
        { status: 503 }
      );
    }

    const created = await prisma.contactSubmission.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        submissionType: parsed.data.submissionType,
        subject: parsed.data.subject,
        message: parsed.data.message,
        sourceReference: parsed.data.sourceReference || null,
      },
    });

    return NextResponse.json(
      {
        ok: true,
        id: created.id,
        message:
          "Thank you. Your submission has been saved to the editorial review queue.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to store submission in the database. Verify MySQL connectivity and Prisma schema migrations.",
      },
      { status: 500 }
    );
  }
}
