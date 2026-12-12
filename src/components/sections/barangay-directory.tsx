"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import type { BarangayRecord } from "@/types/content";

const PAGE_SIZE = 12;

export function BarangayDirectory({ barangays, expanded = false }: {
  expanded?: boolean;
  barangays: Pick<BarangayRecord, "name" | "slug">[];
}) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const filter = query.trim().toLowerCase();
  const matches = barangays.filter(({ name }) => name.toLowerCase().includes(filter));
  const start = page * PAGE_SIZE;
  const visible = expanded ? matches : matches.slice(start, start + PAGE_SIZE);
  const end = start + visible.length;
  const control = "grid size-10 cursor-pointer place-items-center rounded-full border border-white/40 transition-colors enabled:hover:bg-white/15 disabled:cursor-default disabled:opacity-35";

  return (
    <div className="flex flex-col gap-6">
      {!expanded && (
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">Community directory</h3>
          <Link href="/community#barangays" className="inline-flex shrink-0 items-center gap-1 text-sm text-on-media-accent hover:underline">
            View all {barangays.length} <ArrowUpRight className="size-4" />
          </Link>
        </div>
      )}
      <label className="flex w-full max-w-xl items-center gap-3 rounded-lg border border-white/25 bg-white/[0.07] px-4 focus-within:border-on-media-accent">
        <Search className="size-5 text-on-media-accent" />
        <input
          type="search"
          aria-label="Search barangays"
          placeholder="Search by barangay name"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          className="h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-white/70"
        />
      </label>
      <ul className={`grid grid-cols-2 content-start gap-x-4 sm:gap-x-10 ${expanded ? "md:grid-cols-3 lg:grid-cols-4" : "min-h-72"}`}>
        {!matches.length && (
          <li className="col-span-full self-center py-8 text-center">
            <button type="button" className="cursor-pointer text-on-media-accent underline" onClick={() => setQuery("")}>
              Clear search
            </button>
          </li>
        )}
        {visible.map(({ name, slug }) => (
          <li key={slug} className="border-b border-white/15">
            <a
              href={`/community#barangay-${slug}`}
              className="group flex h-full min-h-12 items-center justify-between gap-1 py-2 text-sm font-medium hover:text-on-media-accent sm:text-base"
            >
              <span className="wrap-anywhere">{name}</span>
              <ArrowUpRight className="size-4 shrink-0 text-on-media-accent/65 transition-transform group-hover:text-on-media-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3">
        <p role="status" className={expanded && matches.length ? "sr-only" : "text-sm text-on-media-muted tabular-nums"}>
          {matches.length ? `${start + 1}–${end} of ${matches.length}` : "No barangays found"}
        </p>
        {!expanded && (
          <div className="flex gap-2">
            <button type="button" aria-label="Previous barangays" className={control} disabled={!page} onClick={() => setPage(page - 1)}>
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" aria-label="Next barangays" className={control} disabled={end >= matches.length} onClick={() => setPage(page + 1)}>
              <ArrowRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
