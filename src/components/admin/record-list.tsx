"use client";

import { useActionState, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { reviewRecord } from "@/app/admin/review";
import { isCollection, type Section } from "@/config/cms";
import type { Entry } from "@/lib/cms-records";
import {
  PublicationBadge,
  VerificationBadge,
} from "@/components/cards/verification-badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const pageSize = 12;
const control =
  "min-w-0 rounded-md border border-input bg-surface px-3 py-2 text-sm";
const display = (s: string) =>
  /^[A-Z_]+$/.test(s)
    ? s
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(/^./, (c) => c.toUpperCase())
    : s;

function ReviewForm({ row, admin }: { row: Entry; admin: boolean }) {
  const [message, action, pending] = useActionState(reviewRecord, "");
  const w = row.workflow;
  if (!w || w.publicationStatus === "ARCHIVED") return null;
  const canConfirm = admin && !w.demonstration && !w.candidate;
  return (
    <form
      action={action}
      className="mt-5 grid gap-3 border-t border-border pt-4"
    >
      <input type="hidden" name="collection" value={w.collection} />
      <input type="hidden" name="id" value={row.id} />
      <input type="hidden" name="version" value={w.version} />
      <label className="grid gap-1 font-semibold">
        Review decision
        <select className={control} name="decision" defaultValue="" required>
          <option value="" disabled>
            Choose a decision
          </option>
          <option value="flag">Flag for factual review</option>
          {canConfirm && w.verificationStatus !== "VERIFIED" && (
            <option value="verify">Mark facts verified</option>
          )}
          {["DRAFT", "REVISION_REQUESTED"].includes(w.publicationStatus) && (
            <option value="submit">Submit for approval</option>
          )}
          {admin && w.publicationStatus === "PENDING_REVIEW" && (
            <option value="revise">Request revision</option>
          )}
          {canConfirm &&
            w.publicationStatus === "PENDING_REVIEW" &&
            w.verificationStatus === "VERIFIED" && (
              <option value="approve">Approve publication in CMS</option>
            )}
        </select>
      </label>
      <label className="grid gap-1 font-semibold">
        Review note
        <textarea
          className={control + " font-normal"}
          name="note"
          placeholder="Describe the issue or cite the source you checked."
          required
          minLength={3}
          maxLength={1500}
        />
      </label>
      <p className="text-xs text-muted-foreground">
        Changes apply to the CMS only. The public site uses separately curated
        content.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled={pending}>
          {pending ? "Saving…" : "Save review"}
        </Button>
        <span role="status">{message}</span>
      </div>
    </form>
  );
}

export function RecordList({
  rows,
  section,
  admin,
}: {
  rows: Entry[];
  section: Section;
  admin: boolean;
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [publication, setPublication] = useState("");
  const [verification, setVerification] = useState("");
  const [page, setPage] = useState(0);
  const editorial = isCollection(section) || section === "reviews";
  const term = query.trim().toLowerCase();
  const matches = rows.filter(
    (r) =>
      (!group || group === r.group) &&
      (!publication || publication === r.workflow?.publicationStatus) &&
      (!verification || verification === r.workflow?.verificationStatus) &&
      (!term ||
        [r.title, r.detail, r.group, r.body]
          .join(" ")
          .toLowerCase()
          .includes(term)),
  );
  const pages = Math.ceil(matches.length / pageSize);
  const current = Math.min(page, Math.max(0, pages - 1));
  const start = current * pageSize;

  function filter(
    label: string,
    options: string[],
    value: string,
    set: (s: string) => void,
  ) {
    return (
      <select
        aria-label={label}
        className={control}
        value={value}
        onChange={(e) => {
          set(e.target.value);
          setPage(0);
        }}
      >
        <option value="">{label}</option>
        {[...new Set(options)]
          .filter(Boolean)
          .sort()
          .map((o) => (
            <option value={o} key={o}>
              {display(o)}
            </option>
          ))}
      </select>
    );
  }

  return (
    <section className="rounded-xl border border-border bg-surface text-sm">
      <div className="grid gap-3 p-4 sm:grid-cols-2 xl:flex">
        <div className="relative min-w-0 flex-1">
          <Search
            size={16}
            className="absolute left-3 top-3 text-muted-foreground"
          />
          <Input
            aria-label="Search records"
            type="search"
            placeholder="Search records"
            className="pl-9"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
        </div>
        {filter(
          "All groups",
          rows.map((r) => r.group),
          group,
          setGroup,
        )}
        {editorial &&
          filter(
            "All publication states",
            rows.map((r) => r.workflow!.publicationStatus),
            publication,
            setPublication,
          )}
        {editorial &&
          filter(
            "All verification states",
            rows.map((r) => r.workflow!.verificationStatus),
            verification,
            setVerification,
          )}
      </div>
      <div className="flex min-h-12 items-center justify-between gap-2 border-y border-border bg-background px-5 text-xs text-muted-foreground">
        <span role="status">
          {matches.length
            ? start +
              1 +
              "–" +
              Math.min(start + pageSize, matches.length) +
              " of "
            : ""}
          {matches.length} {matches.length === 1 ? "record" : "records"}
        </span>
        {(query || group || publication || verification) && (
          <Button
            variant="link"
            size="sm"
            onClick={() => {
              setQuery("");
              setGroup("");
              setPublication("");
              setVerification("");
              setPage(0);
            }}
          >
            Clear filters
          </Button>
        )}
      </div>
      {!matches.length && (
        <p className="p-10 text-center text-muted-foreground">
          {rows.length
            ? "No matches. Try a different search or clear the filters."
            : section === "reviews"
              ? "No records need review."
              : "No records yet."}
        </p>
      )}
      {matches.slice(start, start + pageSize).map((row) => {
        const w = row.workflow;
        const info = (
          <>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-primary">{row.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {display(row.group)} · {row.detail}
                {w?.demonstration && " · Demonstration entry"}
                {w?.candidate && " · Research candidate"}
              </p>
            </div>
            {w && (
              <div className="flex flex-wrap gap-2">
                <PublicationBadge status={w.publicationStatus} />
                <VerificationBadge status={w.verificationStatus} />
              </div>
            )}
          </>
        );
        const style =
          "flex flex-col gap-3 px-5 py-4 [overflow-wrap:anywhere] sm:flex-row sm:items-center";
        if (!w && !row.body)
          return (
            <div key={row.id} className={style + " border-b border-border"}>
              {info}
            </div>
          );
        return (
          <details
            key={(w?.collection ?? section) + row.id}
            className="group border-b border-border last:border-0"
          >
            <summary
              className={
                style +
                " relative cursor-pointer list-none pr-12 hover:bg-secondary-surface focus-visible:outline-2 focus-visible:outline-ring"
              }
            >
              {info}
              <ChevronDown
                size={16}
                className="absolute right-5 top-5 group-open:rotate-180"
              />
            </summary>
            <div className="bg-background p-5">
              <p className="max-w-prose whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]">
                {row.body}
              </p>
              {row.latestNote && (
                <div className="mt-4 rounded-lg border border-border bg-surface p-4">
                  <p className="font-semibold">Latest review</p>
                  <p className="mt-1 whitespace-pre-wrap text-muted-foreground [overflow-wrap:anywhere]">
                    {row.latestNote}
                  </p>
                </div>
              )}
              {w && <ReviewForm row={row} admin={admin} />}
            </div>
          </details>
        );
      })}
      {pages > 1 && (
        <div className="flex items-center justify-between p-4">
          <Button
            variant="outline"
            size="sm"
            disabled={!current}
            onClick={() => setPage(current - 1)}
          >
            Previous
          </Button>
          <span>
            {current + 1} / {pages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={current + 1 >= pages}
            onClick={() => setPage(current + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </section>
  );
}
