import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { destinationShowcaseMedia, showcasePhotoLicense } from "@/data/destination-showcase-media";

const park = destinationShowcaseMedia["overview-nature-and-culture-park"]?.photo;

export const metadata: Metadata = {
  title: "Contact & Corrections",
  description: "Send Discover Quezon a question, correction, event, or local business listing.",
};

export default function ContactPage() {
  return (
    <div className="bg-linear-to-br from-surface-subtle via-background to-secondary-surface">
      <div className="mx-auto max-w-7xl px-5 pt-7 pb-16 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="size-3.5" />
          <span aria-current="page">Contact</span>
        </nav>
        <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <section className="relative isolate flex flex-col justify-between overflow-hidden rounded-3xl bg-primary p-6 text-on-media sm:p-10 lg:min-h-[36rem] lg:self-stretch">
            {park && (
              <Image src={park.src} alt="" fill preload sizes="(min-width: 1024px) 500px, 100vw"
                className="-z-20 object-cover" />
            )}
            <div className="absolute inset-0 -z-10 bg-linear-to-b from-media-deep/95 via-media-deep/70 to-media-deep/40" />
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-widest text-on-media-accent uppercase">
                <span className="h-px w-8 bg-current" /> Quezon, Bukidnon
              </p>
              <h1 className="mt-7 font-editorial text-4xl leading-[1.06] font-semibold tracking-tight sm:text-5xl xl:text-6xl">
                Contact <em className="block text-on-media-accent">Discover Quezon</em>
              </h1>
              <p className="mt-5 max-w-md leading-relaxed text-on-media-muted">
                Have a local story to share or spotted an outdated listing? Your knowledge helps keep this guide accurate for residents and visitors.
              </p>
            </div>
            {park && (
              <p className="mt-14 w-fit rounded-md bg-media-deep/80 px-2 py-1 text-[11px] text-on-media-muted">
                Overview Park · <a className="underline" href={park.sourceUrl}>{park.author}</a>
                {" · "}<a className="underline" href={showcasePhotoLicense}>CC BY-SA 4.0</a> · Cropped
              </p>
            )}
          </section>
          <section id="submission" className="scroll-mt-28 rounded-3xl border border-border bg-surface p-5 shadow-sm sm:p-9">
            <p className="text-xs font-semibold tracking-[0.16em] text-secondary uppercase">Community submissions</p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-primary sm:text-4xl">Send a community update</h2>
            <p className="mt-3 mb-7 text-sm leading-relaxed text-muted-foreground">
              Submit a listing, event, correction, or question for review. A link or a dated observation helps the editorial team verify the details.
            </p>
            <Suspense fallback={<p role="status">Loading contact form…</p>}>
              <ContactForm />
            </Suspense>
          </section>
        </div>
        <p className="mt-7 text-center text-sm leading-relaxed text-muted-foreground">
          Discover Quezon is an independent guide. For government services, contact the municipality directly.
        </p>
      </div>
    </div>
  );
}
