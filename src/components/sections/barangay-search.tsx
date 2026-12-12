"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, MapPin, Search } from "lucide-react";
import { DestinationCredit } from "@/components/cards/destination-credit";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { satelliteCenters } from "@/data/barangay-satellite";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import type { ArticleRecord, BarangayRecord, DestinationRecord } from "@/types/content";

type Profile = Pick<BarangayRecord, "slug" | "name" | "summary" | "classification" | "population2024" | "verificationStatus" | "sourceReference"> & {
  story?: Pick<ArticleRecord, "slug" | "title" | "imageUrl"> & { credit: ArticleRecord["imageCredit"] };
  destination?: Pick<DestinationRecord, "slug" | "name" | "isResearchCandidate">;
};

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function LocalFeature({ place }: { place: Profile }) {
  const { story, destination } = place;
  if (!story && !destination) {
    if (!Object.hasOwn(satelliteCenters, place.slug)) return null;
    return (
      <figure>
        <Image
          src={`/images/barangays/${place.slug}.webp`}
          alt={`Satellite view of the area around ${place.name}, Quezon, Bukidnon`}
          width={400}
          height={200}
          unoptimized
          className="w-full rounded-xl"
        />
        <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Satellite view around {place.name} · 23 March 2026
          <a className="block underline underline-offset-2"
            href="https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2A_51NYJ_20260323_0_L2A">
            Contains modified Copernicus Sentinel data 2026
          </a>
        </figcaption>
      </figure>
    );
  }
  const photo = destination && destinationShowcaseMedia[destination.slug]?.photo;
  const src = story?.imageUrl ?? photo?.src;
  const credit = story?.credit;

  return (
    <div className="border-b border-border pb-5">
      {src && (
        <figure>
          <div className="relative aspect-[2.5] overflow-hidden rounded-xl">
            <Image src={src} alt={credit?.caption ?? destination?.name ?? ""} fill
              sizes="(min-width: 1024px) 490px, 95vw"
              className="object-cover" style={{ objectPosition: credit?.position ?? photo?.position }} />
          </div>
          <figcaption className="mt-2 text-[11px] text-muted-foreground">
            {credit && (
              <>
                <a href={credit.sourceUrl} className="underline">{credit.author}</a>
                {" · "}<a className="underline" href={credit.license.href}>{credit.license.label}</a> · Cropped
              </>
            )}
            {destination && <DestinationCredit slug={destination.slug} />}
          </figcaption>
        </figure>
      )}
      {story && (
        <Link className="mt-3 inline-flex items-center gap-2 font-semibold text-primary hover:underline" href={`/stories/${story.slug}`}>
          {story.title} <ArrowUpRight className="size-4" />
        </Link>
      )}
      {destination && (
        <div className="mt-3">
          {destination.isResearchCandidate && <p className="text-xs text-warning">Destination under review</p>}
          <Link href={`/explore/${destination.slug}`} className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            {destination.name} <ArrowUpRight className="size-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function BarangaySearch({ barangays, censusUrl }: { barangays: Profile[]; censusUrl: string }) {
  const [query, setQuery] = useState("");
  const profile = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
  const term = query.trim().toLowerCase();
  const filtered = barangays.filter((place) => place.name.toLowerCase().includes(term));
  const selected = filtered.find((place) => hash === `#barangay-${place.slug}`)
    ?? filtered.find((place) => place.slug === "poblacion")
    ?? filtered[0];

  // A linked profile may only exist after hydration or a hash change.
  useEffect(() => {
    if (!hash.startsWith("#barangay-") || hash !== `#${profile.current?.id}`) return;
    profile.current?.scrollIntoView({ block: "start", behavior: "instant" });
    const menu = list.current;
    const active = menu?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!menu || !active) return;
    const offset = active.getBoundingClientRect().top - menu.getBoundingClientRect().top;
    if (offset < 0 || offset + active.offsetHeight > menu.clientHeight) {
      menu.scrollTop += offset - (menu.clientHeight - active.offsetHeight) / 2;
    }
  }, [hash]);

  return (
    <div className="mt-7 grid items-start gap-7 lg:grid-cols-2 lg:gap-12">
      <div>
        <label className="flex h-12 items-center gap-3 rounded-full border border-input bg-surface px-5 focus-within:ring-2 focus-within:ring-primary">
          <Search className="size-5 shrink-0 text-secondary" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
            aria-label="Filter barangays" placeholder="Search by barangay name"
            className="w-full min-w-0 bg-transparent outline-none" />
        </label>
        <div className="my-4 flex items-center justify-between text-sm text-muted-foreground">
          <p role="status">{filtered.length} of {barangays.length} barangays</p>
          {query && <button type="button" className="cursor-pointer text-primary underline" onClick={() => setQuery("")}>Clear search</button>}
        </div>
        <ul ref={list} aria-label="Barangays" className="grid max-h-[17.5rem] grid-cols-2 gap-2 overflow-y-auto p-1 pr-2 [scrollbar-color:var(--secondary)_transparent] [scrollbar-width:thin] lg:max-h-[31.5rem]">
          {filtered.map((place) => (
            <li key={place.slug}>
              <a href={`#barangay-${place.slug}`} aria-current={selected === place ? "true" : undefined}
                className="flex h-full min-h-12 items-center justify-between gap-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-primary hover:border-secondary aria-current:border-primary aria-current:bg-primary aria-current:text-on-media sm:px-4">
                <span className="wrap-anywhere">{place.name}</span><ChevronRight className="size-4 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
        {!selected && <p className="py-6 text-muted-foreground">No matching barangay. Try a shorter name.</p>}
      </div>

      <div>
        {selected && (
          <article
            ref={profile}
            id={hash === `#barangay-${selected.slug}` ? hash.slice(1) : undefined}
            aria-label={selected.name}
            className="scroll-mt-28 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7 target:ring-2 target:ring-primary"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-widest text-accent-civic uppercase">
                <MapPin className="size-4" /> Barangay profile
              </p>
              <VerificationBadge status={selected.verificationStatus} />
            </div>
            <h3 aria-live="polite" className="mb-4 font-editorial text-4xl font-semibold text-primary">{selected.name}</h3>
            <LocalFeature place={selected} />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{selected.summary}</p>
            <dl className="my-5 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div><dt className="text-xs text-muted-foreground">Classification</dt><dd>{selected.classification}</dd></div>
              <div><dt className="text-xs text-muted-foreground">2024 population</dt><dd>{selected.population2024?.toLocaleString("en-PH") ?? "Unverified"}</dd></div>
            </dl>
            <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
              Sources{" "}
              <a href={censusUrl} className="text-primary underline underline-offset-2">PSA classification and 2024 census</a>
              {" · "}
              <a href={selected.sourceReference} className="text-primary underline underline-offset-2">PhilAtlas profile for {selected.name}</a>
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Suggest an update <ArrowRight className="size-4" />
            </Link>
          </article>
        )}
      </div>
    </div>
  );
}
