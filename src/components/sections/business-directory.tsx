"use client";

import Image from "next/image";
import { useState } from "react";
import { BedDouble, ChevronDown, Coffee, MapPin, Search, ShoppingBasket, Store, Utensils, Wrench } from "lucide-react";
import type { BusinessRecord } from "@/types/content";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { samplePhotos } from "@/data/sample-photos";

const categories = [
  { name: "All", label: "All", icon: Store },
  { name: "Restaurant", label: "Restaurants", icon: Utensils },
  { name: "Cafe", label: "Cafés", icon: Coffee },
  { name: "Accommodation", label: "Accommodation", icon: BedDouble },
  { name: "Local Shop", label: "Local shops", icon: ShoppingBasket },
  { name: "Service", label: "Services", icon: Wrench },
];

function normalize(text: string) {
  return text.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function BusinessCard({ business }: { business: BusinessRecord }) {
  const photo = business.isDemonstration && samplePhotos[business.slug];

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      {photo && (
        <div className="relative aspect-[4/3] bg-surface-subtle">
          <Image
            src={photo}
            alt=""
            fill
            sizes="(min-width: 1280px) 290px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col px-5 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wider text-accent-celebration uppercase">
            {business.category === "Cafe" ? "Café" : business.category}
          </span>
          <div className={photo ? "absolute top-3 left-3" : undefined}>
            <VerificationBadge status={business.verificationStatus} isDemonstration={business.isDemonstration} />
          </div>
        </div>
        <h3 className="mt-3 font-editorial text-2xl leading-tight font-semibold text-pretty text-primary">
          {business.name}
        </h3>
        <p className="mt-auto mb-5 flex items-center gap-1.5 pt-3 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-secondary" />
          {business.barangayName ? `Brgy. ${business.barangayName}` : "Barangay unverified"}
        </p>
        <details className="group border-t border-border">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-primary">
            Listing details
            <ChevronDown className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{business.summary}</p>
          <dl className="space-y-3 pb-5 text-sm text-muted-foreground wrap-anywhere">
            <div>
              <dt className="font-semibold text-primary">Address</dt>
              <dd>{business.address ?? "Unverified"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">Opening hours</dt>
              <dd>{business.openingHours ?? "Unverified"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-primary">Contact</dt>
              <dd>{business.contactInfo ?? "Unverified"}</dd>
            </div>
          </dl>
        </details>
      </div>
    </article>
  );
}

export function BusinessDirectory({ businesses }: { businesses: BusinessRecord[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [barangay, setBarangay] = useState("");
  const barangays = [...new Set(businesses.flatMap((item) => item.barangayName ? [item.barangayName] : []))].sort();
  const term = normalize(query);
  const filtered = businesses.filter((item) =>
    (category === "All" || category === item.category) &&
    (!barangay || item.barangayName === barangay) &&
    [item.name, item.summary, item.category, item.barangayName, item.address].some(
      (value) => value && normalize(value).includes(term),
    ),
  );

  function resetFilters() {
    setCategory("All");
    setQuery("");
    setBarangay("");
  }

  return (
    <section aria-labelledby="business-heading" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <h2 id="business-heading" className="font-editorial text-3xl font-semibold text-primary sm:text-4xl">
          Business directory
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex h-12 items-center gap-3 rounded-full border border-input bg-surface px-4 focus-within:ring-2 focus-within:ring-primary sm:flex-1 lg:w-80 lg:flex-none">
            <Search className="size-5 shrink-0 text-secondary" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or barangay"
              aria-label="Search local businesses"
              className="w-full min-w-0 bg-transparent outline-none sm:text-sm"
            />
          </label>
          <select aria-label="Filter by barangay" value={barangay} onChange={(event) => setBarangay(event.target.value)}
            className="h-12 rounded-full border border-input bg-surface px-4 text-primary sm:text-sm">
            <option value="">All barangays</option>
            {barangays.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by business category">
        {categories.map(({ name, label, icon: Icon }) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-3 text-sm font-medium text-primary transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-media sm:px-4"
          >
            <Icon className="size-4" /> {label}
          </button>
        ))}
      </div>
      <div className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-sm">
        <p role="status" className="font-semibold text-primary">{filtered.length} {filtered.length === 1 ? "listing" : "listings"}</p>
        {filtered.some((item) => item.isDemonstration) && (
          <p className="text-muted-foreground">Sample listings use illustrative photos and have not been verified by business owners.</p>
        )}
        {(query || barangay || category !== "All") && (
          <button type="button" className="cursor-pointer text-primary underline underline-offset-4 sm:ml-auto" onClick={resetFilters}>
            Clear filters
          </button>
        )}
      </div>
      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((business) => <BusinessCard key={business.id} business={business} />)}
        </div>
      ) : (
        <p className="py-12 text-center font-editorial text-2xl text-primary">
          No matches. Try a different category, barangay, or name.
        </p>
      )}
    </section>
  );
}
