export const contentSections = {
  articles: "Articles & Stories",
  destinations: "Tourism Destinations",
  businesses: "Businesses",
  events: "Events",
  barangays: "Barangays",
  services: "Community Services",
};

export const sections = {
  ...contentSections,
  reviews: "Review Queue",
  media: "Media Library",
  taxonomy: "Categories & Tags",
  inbox: "Contact Inbox",
  users: "User Management",
  logs: "Activity Logs",
  settings: "Website Settings",
};

export type Section = keyof typeof sections;
export type Collection = keyof typeof contentSections;
export const restricted: Section[] = ["inbox", "users", "logs", "settings"];

export function isSection(value: string): value is Section {
  return Object.hasOwn(sections, value);
}

export function isCollection(value: string): value is Collection {
  return Object.hasOwn(contentSections, value);
}
