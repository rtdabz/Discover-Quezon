import Link from "next/link";
import { ArrowRight, ArrowUpRight, ClipboardCheck } from "lucide-react";
import { contentSections } from "@/config/cms";
import { overview } from "@/lib/cms-records";
import { requireCmsUser } from "@/lib/cms-user";

// A signed-out request must redirect before rendering this page.
export const instant = false;

export default async function AdminDashboardPage() {
  await requireCmsUser();
  const { counts, reviews } = await overview();
  const pending = reviews.filter(
    (r) => r.publicationStatus === "PENDING_REVIEW",
  ).length;
  const facts = reviews.filter(
    (r) => r.verificationStatus !== "VERIFIED",
  ).length;
  return (
    <>
      <div>
        <h1 className="font-editorial text-4xl font-semibold text-primary">
          Editorial overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track publication and factual verification across the CMS. The public
          site uses separate curated content.
        </p>
      </div>
      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-3 font-editorial text-2xl font-semibold text-primary">
            <ClipboardCheck size={22} />
            Review queue
          </h2>
          <Link
            href="/admin/reviews"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Open queue <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            [
              "Records to review",
              reviews.length,
              "bg-secondary-surface text-primary",
            ],
            [
              "Awaiting approval",
              pending,
              "bg-information-surface text-information",
            ],
            ["Need fact-checking", facts, "bg-warning-surface text-warning"],
          ].map(([label, count, color]) => (
            <div key={label} className={"rounded-xl p-5 " + color}>
              <p className="text-sm font-medium">{label}</p>
              <p className="mt-2 text-3xl font-semibold tabular-nums">
                {count}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          The queue includes revision requests. A record can need both approval
          and fact-checking.
        </p>
      </section>
      <section>
        <h2 className="mb-4 font-editorial text-2xl font-semibold text-primary">
          Content collections
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {counts.map(({ key, total, count }) => {
            return (
              <Link
                key={key}
                href={"/admin/" + key}
                className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-secondary"
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-primary">
                  {contentSections[key]}
                  <ArrowUpRight size={18} />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  <strong className="mr-3 text-2xl text-foreground">
                    {total}
                  </strong>{" "}
                  total · {count} to review
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
