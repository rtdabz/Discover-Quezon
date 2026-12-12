import Link from "next/link";
import {
  CheckSquare,
  Compass,
  FileText,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { destinationCategoryColor } from "@/config/content-colors";
import { barangaysData } from "@/data/barangays";
import { destinationsData } from "@/data/destinations";
import { articlesData, businessesData, eventsData } from "@/data/editorial";
import {
  PublicationBadge,
  VerificationBadge,
} from "@/components/cards/verification-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminDashboardPage() {
  const session = await auth();
  const unverifiedDestinations = destinationsData.filter(
    (d) => d.verificationStatus !== "VERIFIED"
  );

  const metrics = [
    {
      label: "Official Barangays",
      value: barangaysData.length,
      note: "PSA Roster",
      icon: MapPin,
      iconColor: "text-accent-civic",
      href: "/admin/barangays",
    },
    {
      label: "Destination Candidates",
      value: destinationsData.length,
      note: `${unverifiedDestinations.length} awaiting field verification`,
      icon: Compass,
      iconColor: "text-secondary",
      href: "/admin/destinations",
    },
    {
      label: "Editorial Articles",
      value: articlesData.length,
      note: "Stories & Culture",
      icon: FileText,
      iconColor: "text-accent-heritage",
      href: "/admin/articles",
    },
    {
      label: "Directory & Events",
      value: businessesData.length + eventsData.length,
      note: "Demonstration records",
      icon: CheckSquare,
      iconColor: "text-accent-celebration",
      href: "/admin/reviews",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-primary">
            CMS Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Signed in as <strong>{session?.user?.name}</strong> (
            {session?.user?.role}). Publication approval and factual
            verification are tracked independently.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.label}
              href={m.href}
              className="rounded-md border border-border bg-surface p-5 transition-colors hover:border-primary"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </span>
                <Icon className={`h-4 w-4 shrink-0 ${m.iconColor}`} />
              </div>
              <p className="mt-2 font-editorial text-3xl font-semibold text-primary">
                {m.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{m.note}</p>
            </Link>
          );
        })}
      </div>

      {/* Workflow Notice */}
      <div className="rounded-md border border-information-border bg-information-surface p-5">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-information" />
          <div className="text-sm">
            <p className="font-semibold text-information">
              Editorial &amp; Verification Workflow
            </p>
            <p className="mt-1 text-xs leading-relaxed text-information">
              <strong>Publishing Flow:</strong> Draft → Pending Review →
              Published (or Revision Requested / Archived). Editors can create,
              edit, and submit for review; only Administrators can publish,
              archive, manage accounts, or change system settings.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Destination Verification Table */}
      <div className="rounded-md border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-editorial text-xl font-semibold text-primary">
            Destination Research Queue
          </h2>
          <Link
            href="/admin/destinations"
            className="text-xs font-medium text-primary hover:text-secondary"
          >
            Manage all →
          </Link>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Destination</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Publication</TableHead>
              <TableHead>Verification</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {destinationsData.slice(0, 6).map((dest) => (
              <TableRow key={dest.id}>
                <TableCell className="font-medium">{dest.name}</TableCell>
                <TableCell className={`text-xs ${destinationCategoryColor[dest.category]}`}>
                  {dest.category}
                </TableCell>
                <TableCell>
                  <PublicationBadge status={dest.publicationStatus} />
                </TableCell>
                <TableCell>
                  <VerificationBadge
                    status={dest.verificationStatus}
                    isResearchCandidate={dest.isResearchCandidate}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
