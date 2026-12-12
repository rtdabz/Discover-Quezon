import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactAssistant } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Community Assistant",
  description:
    "Ask about Quezon, Bukidnon or share a local update and photo with Discover Quezon.",
};

export default function ContactPage() {
  return (
    <div
      id="submission"
      className="mx-auto max-w-5xl scroll-mt-24 px-3 py-4 sm:px-8 sm:py-8"
    >
      <Suspense
        fallback={<p role="status">Loading the community assistant…</p>}
      >
        <ContactAssistant />
      </Suspense>
    </div>
  );
}
