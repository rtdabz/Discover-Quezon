import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Map } from "lucide-react";
import { ExploreDirectory } from "@/components/sections/explore-directory";
import { destinationsData } from "@/data/destinations";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";

export const metadata: Metadata = {
  title: "Explore Destinations",
  description: "Browse waterfalls, peaks, caves, and cultural sites in Quezon, Bukidnon by category or barangay.",
};

export default function ExplorePage() {
  const photo = destinationShowcaseMedia["san-roque-falls"]?.photo;
  const destinations = destinationsData.filter((item) => item.publicationStatus === "PUBLISHED");

  return (
    <div className="bg-background">
      <header className="relative isolate overflow-hidden bg-media-deep text-on-media">
        {photo && (
          <Image
            src={photo.src}
            alt=""
            preload
            fill
            sizes="100vw"
            className="-z-20 object-cover object-[45%_50%] sm:ml-[38%] sm:w-[62%]!"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-media-deep/90 to-media-deep/35 sm:from-media-deep sm:from-38% sm:via-media-deep/65 sm:via-50% sm:to-transparent" />
        <div className="mx-auto max-w-7xl px-5 pt-7 pb-6 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page">Explore</span>
          </nav>
          <div className="py-14 sm:py-16">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Bukidnon, Philippines
            </p>
            <h1 className="mt-5 font-editorial text-[clamp(3.4rem,7vw,6.5rem)] leading-[1.04] font-semibold tracking-tight">
              Explore <em className="text-on-media-accent">Quezon</em>
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-pretty sm:max-w-[45%] lg:text-lg">
              Follow the Pulangui River through limestone canyons or look out over the highlands from Overview Park.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/maps" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 bg-media-deep/40 px-5 text-sm font-semibold transition-colors hover:bg-primary">
              <Map className="size-4 text-on-media-accent" /> Explore the map
            </Link>
            {photo && (
              <p className="rounded-md bg-media-deep/80 px-2 py-1 text-[11px]">
                San Roque Falls · <a className="underline" href={photo.sourceUrl}>{photo.author}</a> · Cropped
              </p>
            )}
          </div>
        </div>
      </header>
      <Suspense fallback={<p className="py-16 text-center text-primary">Loading destinations?</p>}>
        <ExploreDirectory destinations={destinations} />
      </Suspense>
    </div>
  );
}
