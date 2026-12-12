"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const SUBMISSION_TYPES = [
  "Information Correction",
  "Destination / Coordinate Update",
  "Local Business Listing",
  "Event Submission",
  "General Inquiry",
] as const;

const submissionTypes: Partial<Record<string, (typeof SUBMISSION_TYPES)[number]>> = {
  business: "Local Business Listing",
  coordinates: "Destination / Coordinate Update",
  event: "Event Submission",
};

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const params = useSearchParams();
  const [submissionType, setSubmissionType] = useState<string>(
    submissionTypes[params.get("type") ?? ""] ?? SUBMISSION_TYPES[0],
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sourceReference, setSourceReference] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          submissionType,
          subject,
          message,
          sourceReference,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          res.status >= 500
            ? "Your update could not be saved. Please try again later."
            : data.error ?? "Please check the details and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ?? "Your submission has been recorded for editorial review."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setSourceReference("");
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting form. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Your Name *
          </label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Juan Dela Cruz"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Email Address *
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Submission Type *
          </label>
          <select
            id="contact-type"
            value={submissionType}
            onChange={(e) => setSubmissionType(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {SUBMISSION_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
          >
            Subject / Listing Name *
          </label>
          <Input
            id="contact-subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., San Roque Falls trail update"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-source"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Source Reference (Optional)
        </label>
        <Input
          id="contact-source"
          value={sourceReference}
          onChange={(e) => setSourceReference(e.target.value)}
          placeholder="Link, barangay office note, or on-site observation date"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground"
        >
          Details *
        </label>
        <Textarea
          id="contact-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your inquiry, verified details, or correction notes..."
        />
      </div>

      {status === "success" && (
        <div role="status" className="flex items-start gap-2 rounded-md border border-success-border bg-success-surface p-3 text-sm text-success">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="flex items-start gap-2 rounded-md border border-error-border bg-error-surface p-3 text-sm text-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <Button className="min-h-12 w-full rounded-full" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Send for review"}
      </Button>
    </form>
  );
}
