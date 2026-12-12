import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Clock,
  DollarSign,
  MapPin,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import { DestinationCredit } from "@/components/cards/destination-credit";
import { destinationsData } from "@/data/destinations";
import { destinationCategoryColor } from "@/config/content-colors";
import { VerificationBadge } from "@/components/cards/verification-badge";

export async function generateStaticParams() {
  return destinationsData.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = destinationsData.find((d) => d.slug === slug);
  if (!dest) return { title: "Destination Not Found" };
  return {
    title: dest.name,
    description: dest.summary,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = destinationsData.find((d) => d.slug === slug);

  if (!destination) {
    notFound();
  }

  const photo = destinationShowcaseMedia[destination.slug]?.photo;
  const src = photo?.src ?? destination.imageUrl;

  return (
    <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Explore Directory
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className={`text-xs font-semibold uppercase tracking-widest ${destinationCategoryColor[destination.category]}`}>
          {destination.category}
        </span>
        <VerificationBadge
          status={destination.verificationStatus}
          isResearchCandidate={destination.isResearchCandidate}
        />
      </div>

      <h1 className="mt-4 font-editorial text-4xl font-semibold text-balance text-primary sm:text-5xl lg:text-6xl">
        {destination.name}
      </h1>

      <div className="relative mt-6 aspect-[5/4] w-full overflow-hidden rounded-2xl sm:aspect-[2/1] border border-border bg-surface-hover">
        {src && (
          <Image
            src={src}
            alt={destination.name}
            fill
            preload
            sizes="(min-width: 1152px) 1088px, 100vw"
            style={{ objectPosition: photo?.position }}
            className="object-cover"
          />
        )}
      </div>

      {photo && (
        <p className="mt-2 text-right text-muted-foreground">
          <DestinationCredit slug={destination.slug} />
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-md border border-warning-border bg-warning-surface p-4 text-sm text-foreground">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <div>
                <p className="font-semibold text-warning">
                  Research Candidate — Unverified Details
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Visitor access, fees, hours, and trail conditions await field verification.
                  Check with local officials before planning a visit.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-semibold text-primary">
              Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
              {destination.description}
            </p>
          </div>

          <div className="rounded-md border border-border bg-surface p-5 text-xs text-muted-foreground">
            <p>
              <strong className="text-foreground">Source Reference:</strong>{" "}
              {destination.sourceReference}
            </p>
            <p className="mt-1">
              <strong className="text-foreground">Last Verified:</strong>{" "}
              {destination.lastVerifiedAt ?? "Not yet verified"}
            </p>
          </div>
        </div>

        <aside className="space-y-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
          <h2 className="font-editorial text-2xl font-semibold text-primary">
            Visitor Information
          </h2>

          <dl className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-civic" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Location</dt>
                <dd className="text-foreground">
                  {destination.barangayName
                    ? `Barangay ${destination.barangayName}, Quezon, Bukidnon`
                    : "Barangay location unverified"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-border pt-3">
              <DollarSign className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Entrance Fee</dt>
                <dd className="text-muted-foreground">
                  {destination.entranceFee ?? "Unavailable / Unverified"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-border pt-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Opening Hours</dt>
                <dd className="text-muted-foreground">
                  {destination.openingHours ?? "Unavailable / Unverified"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-border pt-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">Contact</dt>
                <dd className="text-muted-foreground">
                  {destination.contactInfo ?? "Unavailable / Unverified"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-border pt-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <div>
                <dt className="text-xs font-medium text-muted-foreground">
                  Safety &amp; Trail Conditions
                </dt>
                <dd className="text-muted-foreground">
                  {destination.safetyNote ??
                    "Unverified — Always consult local barangay officials before visiting."}
                </dd>
              </div>
            </div>
          </dl>

          <div className="border-t border-border pt-4">
            <Link
              href="/contact"
              className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              Submit Verified Site Details
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
