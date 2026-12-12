import { prisma } from "@/lib/prisma";
import {
  contentSections,
  isCollection,
  type Collection,
  type Section,
} from "@/config/cms";
import type { PublicationStatus, VerificationStatus } from "@/types/content";

export interface Entry {
  id: string;
  title: string;
  group: string;
  detail: string;
  body?: string;
  latestNote?: string;
  workflow?: {
    collection: Collection;
    publicationStatus: PublicationStatus;
    verificationStatus: VerificationStatus;
    version: string;
    demonstration: boolean;
    candidate: boolean;
  };
}

type Content = {
  id: string;
  updatedAt: Date;
  publicationStatus: PublicationStatus;
  verificationStatus: VerificationStatus;
  isDemonstration?: boolean;
  isResearchCandidate?: boolean;
};

function entry(
  collection: Collection,
  row: Content,
  title: string,
  group: string,
  detail: string,
  body: string,
): Entry {
  return {
    id: row.id,
    title,
    group,
    detail,
    body,
    workflow: {
      collection,
      publicationStatus: row.publicationStatus,
      verificationStatus: row.verificationStatus,
      version: row.updatedAt.toISOString(),
      demonstration: !!row.isDemonstration,
      candidate: !!row.isResearchCandidate,
    },
  };
}

const location = { barangay: { select: { name: true } } };
const orderBy = { updatedAt: "desc" } as const;

export async function contentRows(key: Collection): Promise<Entry[]> {
  switch (key) {
    case "articles":
      return (
        await prisma.article.findMany({
          orderBy,
          include: { author: { select: { name: true } } },
        })
      ).map((r) =>
        entry(
          key,
          r,
          r.title,
          r.section,
          r.author.name,
          r.excerpt + "\n\n" + r.content,
        ),
      );
    case "destinations":
      return (
        await prisma.destination.findMany({ orderBy, include: location })
      ).map((r) =>
        entry(
          key,
          r,
          r.name,
          r.category,
          r.barangay?.name ?? "Barangay unconfirmed",
          r.summary + "\n\n" + r.description,
        ),
      );
    case "businesses":
      return (
        await prisma.business.findMany({ orderBy, include: location })
      ).map((r) =>
        entry(
          key,
          r,
          r.name,
          r.category,
          r.barangay?.name ?? r.address ?? "Location unconfirmed",
          r.summary,
        ),
      );
    case "events":
      return (await prisma.event.findMany({ orderBy })).map((r) =>
        entry(
          key,
          r,
          r.title,
          r.eventType,
          r.dateDisplay,
          r.location + "\n\n" + r.summary,
        ),
      );
    case "barangays":
      return (
        await prisma.barangay.findMany({ orderBy: { psgcOrder: "asc" } })
      ).map((r) =>
        entry(
          key,
          r,
          r.name,
          r.classification,
          "PSGC order " + r.psgcOrder,
          r.summary,
        ),
      );
    case "services":
      return (
        await prisma.communityService.findMany({ orderBy, include: location })
      ).map((r) =>
        entry(
          key,
          r,
          r.name,
          r.category,
          r.barangay?.name ?? "Barangay unconfirmed",
          r.description,
        ),
      );
  }
}

type Status = Pick<Content, "publicationStatus" | "verificationStatus">;

function needsReview(workflow: Status) {
  return (
    workflow.publicationStatus !== "ARCHIVED" &&
    (workflow.publicationStatus === "PENDING_REVIEW" ||
      workflow.publicationStatus === "REVISION_REQUESTED" ||
      workflow.verificationStatus !== "VERIFIED")
  );
}

export const collections = Object.keys(contentSections) as Collection[];

export async function overview() {
  const select = { publicationStatus: true, verificationStatus: true };
  const queries = {
    articles: prisma.article.findMany({ select }),
    destinations: prisma.destination.findMany({ select }),
    businesses: prisma.business.findMany({ select }),
    events: prisma.event.findMany({ select }),
    barangays: prisma.barangay.findMany({ select }),
    services: prisma.communityService.findMany({ select }),
  };
  const groups = await Promise.all(
    collections.map(async (key) => {
      const rows = await queries[key];
      return { key, total: rows.length, reviews: rows.filter(needsReview) };
    }),
  );
  return {
    counts: groups.map(({ key, total, reviews }) => ({
      key,
      total,
      count: reviews.length,
    })),
    reviews: groups.flatMap((group) => group.reviews),
  };
}

async function queue() {
  const rows = (await Promise.all(collections.map(contentRows))).flat();
  const reviews = rows
    .filter((row) => needsReview(row.workflow!))
    .sort(
      (a, b) =>
        Number(b.workflow?.publicationStatus === "PENDING_REVIEW") -
        Number(a.workflow?.publicationStatus === "PENDING_REVIEW"),
    );
  return reviews;
}

const format = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  dateStyle: "medium",
  timeStyle: "short",
});

export async function moduleRows(key: Section): Promise<Entry[]> {
  const rows = await loadRows(key);
  if (!rows.length || !(isCollection(key) || key === "reviews")) return rows;

  const notes = await prisma.contentReview.findMany({
    where: {
      entityId: { in: rows.map((row) => row.id) },
      entityType: key === "reviews" ? { in: collections } : key,
    },
    orderBy: { createdAt: "desc" },
    distinct: ["entityType", "entityId"],
    select: {
      entityType: true,
      entityId: true,
      notes: true,
      createdAt: true,
      reviewer: { select: { name: true } },
    },
  });
  const byRecord = new Map(
    notes.map((n) => [
      n.entityType + "/" + n.entityId,
      format.format(n.createdAt) +
        " · " +
        n.reviewer.name +
        "\n" +
        (n.notes ?? ""),
    ]),
  );
  return rows.map((row) => ({
    ...row,
    latestNote: byRecord.get(row.workflow!.collection + "/" + row.id),
  }));
}

async function loadRows(key: Section): Promise<Entry[]> {
  if (isCollection(key)) return contentRows(key);
  switch (key) {
    case "reviews":
      return (await queue()).map((row) => ({
        ...row,
        detail: [row.group, row.detail].join(" · "),
        group: contentSections[row.workflow!.collection],
      }));
    case "media":
      return (
        await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } })
      ).map((r) => ({
        id: r.id,
        title: r.title,
        group: r.mimeType ?? "Media",
        detail: r.altText || "Missing alternative text",
        body: r.url,
      }));
    case "taxonomy": {
      const [categories, tags] = await Promise.all([
        prisma.category.findMany({ orderBy: { name: "asc" } }),
        prisma.tag.findMany({ orderBy: { name: "asc" } }),
      ]);
      return [
        ...categories.map((r) => ({
          id: "category-" + r.id,
          title: r.name,
          group: "Category",
          detail: r.module + " · " + r.slug,
          body: r.description ?? "",
        })),
        ...tags.map((r) => ({
          id: "tag-" + r.id,
          title: r.name,
          group: "Tag",
          detail: r.slug,
        })),
      ];
    }
    case "users":
      return (
        await prisma.user.findMany({
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
          },
          orderBy: { name: "asc" },
        })
      ).map((r) => ({
        id: r.id,
        title: r.name,
        group: r.role,
        detail: r.email + (r.isActive ? " · Active" : " · Inactive"),
      }));
    case "settings":
      return (
        await prisma.siteSetting.findMany({
          where: { key: { in: ["site_name", "psa_2024_population"] } },
        })
      ).map((r) => ({
        id: r.key,
        title: r.description ?? r.key,
        group: "Site setting",
        detail: r.value,
      }));
    case "inbox":
      return (
        await prisma.contactSubmission.findMany({
          orderBy: { createdAt: "desc" },
          take: 100,
        })
      ).map((r) => ({
        id: r.id,
        title: r.subject,
        group: r.submissionType,
        detail: r.status + " · " + format.format(r.createdAt),
        body: [r.name, r.email, r.message, r.sourceReference]
          .filter(Boolean)
          .join("\n\n"),
      }));
    case "logs":
      return (
        await prisma.activityLog.findMany({
          orderBy: { createdAt: "desc" },
          take: 100,
          include: { actor: { select: { name: true } } },
        })
      ).map((r) => ({
        id: r.id,
        title: r.action,
        group: r.entityType,
        detail: r.actor.name + " · " + format.format(r.createdAt),
        body: [r.entityId, r.details].filter(Boolean).join("\n"),
      }));
  }
}
