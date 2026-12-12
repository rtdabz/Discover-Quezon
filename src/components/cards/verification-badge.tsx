import { AlertCircle, CheckCircle2, Clock, HelpCircle } from "lucide-react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { PublicationStatus, VerificationStatus } from "@/types/content";

export function VerificationBadge({
  status,
  isResearchCandidate,
  isDemonstration,
}: {
  status: VerificationStatus;
  isResearchCandidate?: boolean;
  isDemonstration?: boolean;
}) {
  if (isDemonstration) {
    return (
      <Badge variant="information" title="Demonstration placeholder record">
        <HelpCircle className="h-3 w-3" />
        Demonstration Entry
      </Badge>
    );
  }

  switch (status) {
    case "VERIFIED":
      return (
        <Badge variant="verified">
          <CheckCircle2 className="h-3 w-3" />
          Verified
        </Badge>
      );
    case "NEEDS_REVIEW":
      return (
        <Badge variant="needsReview">
          <Clock className="h-3 w-3" />
          {isResearchCandidate ? "Candidate · Needs Review" : "Needs Review"}
        </Badge>
      );
    case "OUTDATED":
      return (
        <Badge variant="outdated">
          <AlertCircle className="h-3 w-3" />
          Outdated
        </Badge>
      );
    case "UNVERIFIED":
    default:
      return (
        <Badge variant="unverified">
          <HelpCircle className="h-3 w-3" />
          {isResearchCandidate ? "Research Candidate · Unverified" : "Unverified"}
        </Badge>
      );
  }
}

export function PublicationBadge({ status }: { status: PublicationStatus }) {
  const labels: Record<PublicationStatus, string> = {
    DRAFT: "Draft",
    PENDING_REVIEW: "Pending Review",
    PUBLISHED: "Published",
    REVISION_REQUESTED: "Revision Requested",
    ARCHIVED: "Archived",
  };

  const variants: Record<PublicationStatus, BadgeProps["variant"]> = {
    DRAFT: "muted",
    PENDING_REVIEW: "needsReview",
    PUBLISHED: "verified",
    REVISION_REQUESTED: "needsReview",
    ARCHIVED: "outline",
  };

  return <Badge variant={variants[status]}>{labels[status]}</Badge>;
}
