import type { DestinationRecord } from "@/types/content";

export const destinationCategoryColor = {
  Waterfalls: "text-accent-civic",
  "Mountains & Peaks": "text-secondary",
  "Canyons & Rivers": "text-accent-civic",
  Caves: "text-accent-heritage",
  "Nature & Culture": "text-accent-heritage",
  "Shrines & Heritage": "text-accent-heritage",
} satisfies Record<DestinationRecord["category"], string>;
