import { notFound } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { destinationCategoryColor } from "@/config/content-colors";
import { auth } from "@/lib/auth";
import { isAdministrator } from "@/lib/permissions";
import { barangaysData } from "@/data/barangays";
import { destinationsData } from "@/data/destinations";
import {
  articlesData,
  businessesData,
  communityServicesData,
  eventsData,
} from "@/data/editorial";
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

const MODULE_META: Record<
  string,
  { title: string; description: string; adminOnly?: boolean }
> = {
  articles: {
    title: "Articles & Stories",
    description: "Manage editorial stories, cultural essays, and agricultural features.",
  },
  destinations: {
    title: "Tourism Destinations",
    description: "Track research candidates, field verification, and visitor details.",
  },
  businesses: {
    title: "Local Businesses",
    description: "Manage restaurants, cafes, accommodations, and local shop listings.",
  },
  events: {
    title: "Events & Calendar",
    description: "Manage upcoming and past community events.",
  },
  barangays: {
    title: "31 Barangays",
    description: "Maintain profiles and verification metadata for all 31 PSA barangays.",
  },
  services: {
    title: "Community Services",
    description: "Education, healthcare, public services, and agricultural support.",
  },
  media: {
    title: "Media Library",
    description: "Cloudinary media assets, alt text, and attribution metadata.",
  },
  taxonomy: {
    title: "Categories & Tags",
    description: "Manage content categories and editorial tags.",
  },
  reviews: {
    title: "Review Queue",
    description: "Submissions pending Administrator publication approval or factual review.",
  },
  users: {
    title: "User Management",
    description: "Manage Administrator and Editor accounts.",
    adminOnly: true,
  },
  logs: {
    title: "Activity Logs",
    description: "Audit trail of CMS actions, reviews, and status changes.",
    adminOnly: true,
  },
  settings: {
    title: "Website Settings",
    description: "System-wide configuration, disclaimers, and census references.",
    adminOnly: true,
  },
};

export default async function AdminModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const meta = MODULE_META[module];
  if (!meta) notFound();

  const session = await auth();
  const isAdmin = isAdministrator(session?.user?.role);

  if (meta.adminOnly && !isAdmin) {
    return (
      <div className="rounded-md border border-error-border bg-error-surface p-6 text-sm text-error">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldAlert className="h-4 w-4" />
          Administrator Access Required
        </div>
        <p className="mt-1 text-xs">
          Editors cannot access {meta.title}. Contact an Administrator if you
          need elevated permissions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-primary">
          {meta.title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{meta.description}</p>
      </div>

      <div className="rounded-md border border-border bg-surface">
        {module === "destinations" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Barangay</TableHead>
                <TableHead>Publication</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {destinationsData.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-medium">{d.name}</TableCell>
                  <TableCell className={destinationCategoryColor[d.category]}>{d.category}</TableCell>
                  <TableCell>{d.barangayName ?? "Unverified"}</TableCell>
                  <TableCell>
                    <PublicationBadge status={d.publicationStatus} />
                  </TableCell>
                  <TableCell>
                    <VerificationBadge
                      status={d.verificationStatus}
                      isResearchCandidate={d.isResearchCandidate}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {module === "articles" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Publication</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {articlesData.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="font-medium">{a.title}</TableCell>
                  <TableCell className="text-accent-heritage">{a.section}</TableCell>
                  <TableCell>{a.authorName}</TableCell>
                  <TableCell>
                    <PublicationBadge status={a.publicationStatus} />
                  </TableCell>
                  <TableCell>
                    <VerificationBadge
                      status={a.verificationStatus}
                      isDemonstration={a.isDemonstration}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {module === "barangays" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Barangay Name</TableHead>
                <TableHead>Classification</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {barangaysData.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>{b.psgcOrder}</TableCell>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell>{b.classification}</TableCell>
                  <TableCell>
                    <VerificationBadge status={b.verificationStatus} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {module === "businesses" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Business</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Barangay</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {businessesData.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.name}</TableCell>
                  <TableCell>{b.category}</TableCell>
                  <TableCell>{b.barangayName ?? "Unverified"}</TableCell>
                  <TableCell>
                    <VerificationBadge
                      status={b.verificationStatus}
                      isDemonstration={b.isDemonstration}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {module === "events" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {eventsData.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.title}</TableCell>
                  <TableCell>{e.eventType}</TableCell>
                  <TableCell className="text-xs">{e.dateDisplay}</TableCell>
                  <TableCell>
                    <VerificationBadge
                      status={e.verificationStatus}
                      isDemonstration={e.isDemonstration}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {module === "services" && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Verification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {communityServicesData.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-accent-civic">{s.category}</TableCell>
                  <TableCell>
                    <VerificationBadge status={s.verificationStatus} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {["media", "taxonomy", "reviews", "users", "logs", "settings"].includes(
          module
        ) && (
          <div className="p-8 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">
              Database-backed module ready for MySQL connection
            </p>
            <p className="mt-1 text-xs leading-relaxed">
              This module connects to the corresponding Prisma models in{" "}
              <code>prisma/schema.prisma</code> (<code>MediaAsset</code>,{" "}
              <code>Category</code>/<code>Tag</code>, <code>ContentReview</code>,{" "}
              <code>User</code>, <code>ActivityLog</code>,{" "}
              <code>SiteSetting</code>). Connect MySQL and run{" "}
              <code>npx prisma migrate dev</code> to enable live CRUD operations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
