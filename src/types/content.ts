export type PublicationStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "PUBLISHED"
  | "REVISION_REQUESTED"
  | "ARCHIVED";

export type VerificationStatus =
  | "UNVERIFIED"
  | "NEEDS_REVIEW"
  | "VERIFIED"
  | "OUTDATED";

export type UserRole = "ADMINISTRATOR" | "EDITOR";

export interface ContentSourceRef {
  label: string;
  url?: string | null;
  referenceYear?: number | null;
  notes?: string | null;
}

export interface ImageCredit {
  author: string;
  sourceUrl: string;
  license: { href: string; label: string };
}

export interface BarangayRecord {
  id: string;
  psgcOrder: number;
  name: string;
  slug: string;
  classification: "Urban" | "Rural" | "Unverified";
  population2024: number | null;
  summary: string;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  lastVerifiedAt: string | null;
}

export interface DestinationRecord {
  id: string;
  name: string;
  slug: string;
  category: "Waterfalls" | "Mountains & Peaks" | "Canyons & Rivers" | "Caves" | "Nature & Culture" | "Shrines & Heritage";
  barangayName: string | null;
  summary: string;
  description: string;
  imageUrl: string | null;
  entranceFee: string | null;
  openingHours: string | null;
  contactInfo: string | null;
  safetyNote: string | null;
  latitude: number | null;
  longitude: number | null;
  isResearchCandidate: boolean;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  lastVerifiedAt: string | null;
  authorName: string;
  updatedByName: string;
}

export interface BusinessRecord {
  id: string;
  name: string;
  slug: string;
  category: "Restaurant" | "Cafe" | "Accommodation" | "Local Shop" | "Service";
  barangayName: string | null;
  address: string | null;
  contactInfo: string | null;
  openingHours: string | null;
  operatingStatus: "Unverified" | "Open (Demonstration)" | "Seasonal";
  summary: string;
  isDemonstration: boolean;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  lastVerifiedAt: string | null;
}

export interface EventRecord {
  id: string;
  title: string;
  slug: string;
  category: "Cultural" | "Community" | "Tourism" | "Agriculture" | "Civic";
  eventType: "UPCOMING" | "PAST" | "RECURRING";
  startDate: string | null;
  endDate: string | null;
  dateDisplay: string;
  location: string;
  summary: string;
  isDemonstration: boolean;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  lastVerifiedAt: string | null;
}

export interface ArticleRecord {
  id: string;
  title: string;
  slug: string;
  section: "Culture" | "Stories" | "Agriculture" | "Community";
  excerpt: string;
  content: string[];
  imageUrl: string | null;
  imageCredit?: ImageCredit & { caption: string; position?: string };
  readTimeMinutes: number;
  authorName: string;
  updatedByName: string;
  publishedAt: string | null;
  isDemonstration: boolean;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  sourceLinks?: (ContentSourceRef & { url: string })[];
  lastVerifiedAt: string | null;
}

export interface CommunityServiceRecord {
  id: string;
  name: string;
  category: "Education" | "Healthcare" | "Public Service" | "Agriculture & Livelihood";
  barangayName: string | null;
  description: string;
  contactInfo: string | null;
  operatingHours: string | null;
  verificationStatus: VerificationStatus;
  publicationStatus: PublicationStatus;
  sourceReference: string;
  lastVerifiedAt: string | null;
}
