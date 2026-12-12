import { notFound } from "next/navigation";
import Link from "next/link";
import { isSection, restricted, sections, type Section } from "@/config/cms";
import { isAdministrator } from "@/lib/permissions";
import { requireCmsUser } from "@/lib/cms-user";
import { moduleRows } from "@/lib/cms-records";
import { RecordList } from "@/components/admin/record-list";

const descriptions: Partial<Record<Section, string>> = {
  reviews:
    "Pending submissions, revision requests and records needing factual review. Archived records are excluded.",
  media: "Registered media assets and their alternative text.",
  taxonomy: "Categories and tags registered in the CMS.",
  users: "Account roles and access status.",
  settings: "Site identity and PSA census references stored in the CMS.",
  logs: "The latest 100 activity entries. Times are shown in Philippine time.",
  inbox:
    "The latest 100 contact submissions. Times are shown in Philippine time.",
};

// A signed-out request must redirect before rendering this page.
export const instant = false;

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const user = await requireCmsUser();
  const { module: key } = await params;
  if (!isSection(key)) notFound();
  const admin = isAdministrator(user.role);
  if (restricted.includes(key) && !admin) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <h1 className="mb-3 font-editorial text-2xl text-primary">
          Administrator access required
        </h1>
        <Link href="/admin" className="underline">
          Return to dashboard
        </Link>
      </div>
    );
  }
  const rows = await moduleRows(key);
  return (
    <>
      <div>
        <h1 className="font-editorial text-4xl font-semibold text-primary">
          {sections[key]}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {descriptions[key] ??
            "Open a record to review its content and update its CMS status."}
        </p>
      </div>
      <RecordList key={key} section={key} rows={rows} admin={admin} />
    </>
  );
}
