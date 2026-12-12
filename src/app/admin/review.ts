"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { isCollection } from "@/config/cms";
import { requireCmsUser } from "@/lib/cms-user";
import { hasPermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

const input = z.object({
  collection: z.string().refine(isCollection),
  id: z.string().min(1).max(191),
  version: z.iso.datetime(),
  decision: z.enum(["flag", "verify", "submit", "approve", "revise"]),
  note: z.string().trim().min(3).max(1500),
});

export async function reviewRecord(_: string, form: FormData) {
  const user = await requireCmsUser();
  const parsed = input.safeParse(Object.fromEntries(form));
  if (!parsed.success)
    return "Check your selection and enter a note of 3 to 1,500 characters.";
  const { collection, id, version, decision, note } = parsed.data;
  if (!isCollection(collection)) return "Unknown collection.";
  const permission =
    decision === "flag"
      ? "content:edit"
      : decision === "submit"
        ? "content:submit_review"
        : "content:publish";
  if (!hasPermission(user.role, permission))
    return "Administrator access required.";

  try {
    const saved = await prisma.$transaction(async (tx) => {
      const where = { id, updatedAt: new Date(version) };
      const record = await (() => {
        switch (collection) {
          case "articles":
            return tx.article.findFirst({ where });
          case "destinations":
            return tx.destination.findFirst({ where });
          case "businesses":
            return tx.business.findFirst({ where });
          case "events":
            return tx.event.findFirst({ where });
          case "barangays":
            return tx.barangay.findFirst({ where });
          case "services":
            return tx.communityService.findFirst({ where });
        }
      })();
      if (!record || record.publicationStatus === "ARCHIVED") return false;
      const previousStatus = record.publicationStatus;
      const demo = "isDemonstration" in record && record.isDemonstration;
      const candidate =
        "isResearchCandidate" in record && record.isResearchCandidate;
      if (
        decision === "submit" &&
        previousStatus !== "DRAFT" &&
        previousStatus !== "REVISION_REQUESTED"
      )
        return false;
      if (
        (decision === "approve" || decision === "revise") &&
        previousStatus !== "PENDING_REVIEW"
      )
        return false;
      if (
        (decision === "verify" || decision === "approve") &&
        (demo || candidate)
      )
        return false;
      if (decision === "approve" && record.verificationStatus !== "VERIFIED")
        return false;

      const publicationStatus =
        decision === "submit"
          ? "PENDING_REVIEW"
          : decision === "approve"
            ? "PUBLISHED"
            : decision === "revise"
              ? "REVISION_REQUESTED"
              : previousStatus;
      const verificationStatus =
        decision === "verify"
          ? "VERIFIED"
          : decision === "flag"
            ? "NEEDS_REVIEW"
            : record.verificationStatus;
      const data = {
        publicationStatus,
        verificationStatus,
        ...(decision === "verify" && { lastVerifiedAt: new Date() }),
      } as const;
      const result = await (() => {
        switch (collection) {
          case "articles":
            return tx.article.updateMany({
              where,
              data: {
                ...data,
                updatedById: user.id,
                publishedAt: decision === "approve" ? new Date() : undefined,
              },
            });
          case "destinations":
            return tx.destination.updateMany({
              where,
              data: { ...data, updatedById: user.id },
            });
          case "businesses":
            return tx.business.updateMany({ where, data });
          case "events":
            return tx.event.updateMany({ where, data });
          case "barangays":
            return tx.barangay.updateMany({ where, data });
          case "services":
            return tx.communityService.updateMany({ where, data });
        }
      })();
      if (result.count !== 1) return false;
      const entity = { entityType: collection, entityId: id };
      await tx.contentReview.create({
        data: {
          ...entity,
          previousStatus,
          newStatus: publicationStatus,
          reviewerId: user.id,
          notes: note,
        },
      });
      await tx.activityLog.create({
        data: {
          ...entity,
          action: decision,
          actorId: user.id,
          details: [
            "title" in record ? record.title : record.name,
            previousStatus + " → " + publicationStatus,
            record.verificationStatus + " → " + verificationStatus,
            note,
          ].join("\n"),
        },
      });
      return true;
    });
    if (!saved)
      return "The record changed or this decision is unavailable. Refresh and check its status.";
  } catch {
    return "Couldn’t save this review. Refresh to check the record before trying again.";
  }
  revalidatePath("/admin", "layout");
  return "Review saved.";
}
