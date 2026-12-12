import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { MapView } from "@/components/maps/map-view";
import { destinationsData } from "@/data/destinations";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Interactive Maps",
  description: "Explore Quezon, Bukidnon on OpenStreetMap and review locations awaiting coordinate verification.",
};

export default function MapsPage() {
  const { lat, lng, zoom } = siteConfig.mapCenter;
  const pending = destinationsData.filter((place) =>
    place.publicationStatus === "PUBLISHED" &&
    (place.latitude === null || place.longitude === null || place.verificationStatus !== "VERIFIED"),
  );
  return (
    <div className="bg-background">
      <PageHeader eyebrow="Northern Mindanao" title="Quezon" accent="Map" breadcrumbLabel="Maps"
        description="Pan across the municipality or zoom in to see roads and waterways. The blue marker shows the approximate center of Quezon." />
      <div className="mx-auto grid max-w-7xl items-start gap-7 px-5 py-10 sm:px-8 lg:grid-cols-[1.9fr_1fr]">
        <section aria-label="Municipal map" className="min-w-0">
          <div className="isolate overflow-hidden rounded-2xl border border-border shadow-sm">
            <MapView />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground"><MapPin className="size-4 text-accent-civic" /> Quezon, Bukidnon</span>
            <a href={`https://www.openstreetmap.org/#map=${zoom}/${lat}/${lng}`} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              Open in OpenStreetMap <ArrowUpRight className="size-4" />
            </a>
          </div>
        </section>
        <aside className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-editorial text-3xl font-semibold text-primary">Destination locations</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            These sites are awaiting coordinate verification. Select a name to read the destination profile.
          </p>
          <ul className="my-4 divide-y divide-border">
            {pending.map((place) => (
              <li key={place.id}>
                <Link href={`/explore/${place.slug}`} className="flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-medium text-primary hover:underline">
                  {place.name}<ArrowUpRight className="size-4 shrink-0 text-secondary" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact?type=coordinates#submission" className="flex min-h-12 items-center justify-center rounded-full bg-primary px-4 text-center text-sm font-semibold text-on-media hover:bg-primary-hover">
            Submit verified coordinates
          </Link>
        </aside>
      </div>
    </div>
  );
}
