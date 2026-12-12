"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Compass, Landmark, Mountain, Search, Trees, Waves, Droplets, MountainSnow } from "lucide-react";
import type { DestinationRecord } from "@/types/content";
import { DestinationCard } from "@/components/cards/destination-card";

const categories = [
  { name: "All", icon: Compass },
  { name: "Waterfalls", icon: Droplets },
  { name: "Mountains & Peaks", icon: Mountain },
  { name: "Canyons & Rivers", icon: Waves },
  { name: "Caves", icon: MountainSnow },
  { name: "Nature & Culture", icon: Trees },
  { name: "Shrines & Heritage", icon: Landmark },
];

export function ExploreDirectory({ destinations }: { destinations: DestinationRecord[] }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const category = categories.find(({ name }) => name === params.get("category"))?.name ?? "All";

  function updateFilters(nextCategory: string, nextQuery: string) {
    setQuery(nextQuery);
    const url = new URL(window.location.href);
    if (nextCategory === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", nextCategory);
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }

  const term = query.trim().toLowerCase();
  const filtered = destinations.filter((dest) =>
    (category === "All" || category === dest.category) &&
    [dest.name, dest.summary, dest.barangayName, dest.category].some((value) => value?.toLowerCase().includes(term)),
  );

  return (
    <section aria-labelledby="directory-title" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <h2 id="directory-title" className="font-editorial text-3xl font-semibold text-primary sm:text-4xl">
          Find a destination
        </h2>
        <label className="flex h-12 items-center gap-3 rounded-full border border-input bg-surface px-5 focus-within:ring-2 focus-within:ring-primary md:w-96">
          <Search className="size-5 shrink-0 text-secondary" />
          <input
            type="search"
            value={query}
            onChange={(event) => updateFilters(category, event.target.value)}
            placeholder="Search destinations or barangays"
            aria-label="Search destinations"
            className="w-full min-w-0 bg-transparent outline-none sm:text-sm"
          />
        </label>
      </div>
      <select
        className="mt-3 h-12 w-full rounded-full border border-input bg-surface px-4 text-primary sm:hidden"
        aria-label="Filter by category"
        value={category}
        onChange={(event) => updateFilters(event.target.value, query)}
      >
        {categories.map(({ name }) => <option key={name} value={name}>{name === "All" ? "All categories" : name}</option>)}
      </select>
      <div className="mt-6 hidden flex-wrap gap-2 sm:flex" role="group" aria-label="Filter by category">
        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => updateFilters(name, query)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border-strong bg-surface px-4 text-sm font-medium text-primary transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-on-media"
          >
            <Icon className="size-4" /> {name}
          </button>
        ))}
      </div>
      <div className="my-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5 text-sm">
        <p role="status" className="font-semibold text-primary">
          {filtered.length} {filtered.length === 1 ? "destination" : "destinations"}
        </p>
        <p className="text-xs text-muted-foreground">Research candidates · Visitor access and site details await field verification.</p>
        {(query || category !== "All") && (
          <button type="button" className="cursor-pointer text-primary underline underline-offset-4" onClick={() => updateFilters("All", "")}>
            Clear filters
          </button>
        )}
      </div>
      {filtered.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
        </div>
      ) : (
        <p className="py-12 text-center font-editorial text-2xl text-primary">
          No matches. Try a different name or category.
        </p>
      )}
    </section>
  );
}
