import { siteConfig } from "@/config/site";
import { barangayDirectory } from "@/data/barangays";
import { destinationsData } from "@/data/destinations";

export const topics = {
  correction: "Information Correction",
  coordinates: "Destination / Coordinate Update",
  business: "Local Business Listing",
  event: "Event Submission",
  story: "Community Story",
  inquiry: "General Inquiry",
};

export type Topic = keyof typeof topics;
export type Reply = {
  text: string;
  href?: string;
  link?: string;
  topic?: Topic;
  destinations?: typeof destinationsData;
  barangays?: typeof barangayDirectory;
};

const places = destinationsData.filter(
  (place) => place.publicationStatus === "PUBLISHED",
);

export function answer(question: string): Reply {
  const query = question
    .toLowerCase()
    .replace(/[?.!,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const sharing =
    /\b(share|submit|send|add|post|list my|report|suggest|upload|register|contribute)\b/.test(
      query,
    );
  if (/\b(correct|correction|wrong|incorrect|fix|outdated)\b/.test(query)) {
    return { text: "Let’s correct the guide.", topic: "correction" };
  }
  if (sharing || /\b(contact|email|message the team)\b/.test(query)) {
    if (/business|shop|store|listing/.test(query))
      return { text: "Let’s add your business details.", topic: "business" };
    if (/event|fiesta|festival/.test(query))
      return { text: "Let’s share your event.", topic: "event" };
    if (/place|destination|coordinate|location/.test(query))
      return { text: "Let’s update a destination.", topic: "coordinates" };
    if (/story|stories|photo/.test(query))
      return { text: "Let’s share your story.", topic: "story" };
    return { text: "I can help you reach the team.", topic: "inquiry" };
  }

  const place = places.find(
    ({ name }) =>
      query.includes(name.toLowerCase().replace(".", "")) ||
      (name.startsWith("Overview") && query.includes("overview park")),
  );
  if (place)
    return {
      text: place.description,
      destinations: [place],
    };

  if (/barangay|brgy|village/.test(query)) {
    return {
      text: `Select any of Quezon’s ${barangayDirectory.length} barangays to view its profile.`,
      barangays: barangayDirectory,
      href: "/community#barangays",
      link: "Browse the directory",
    };
  }
  if (/population|people live|census/.test(query)) {
    return {
      text:
        "Quezon had " +
        siteConfig.psa2024Population.toLocaleString("en-US") +
        " residents in the 2024 PSA census.",
      href: "/about",
      link: "About Quezon",
    };
  }
  if (
    /where|visit|place|explore|touris|attraction|falls|cave|mountain|destination|laag/.test(
      query,
    )
  ) {
    const matches = places.filter(({ name, category }) =>
      query
        .split(" ")
        .some(
          (word) =>
            word.length >= 4 &&
            (name + " " + category).toLowerCase().includes(word),
        ),
    );
    return {
      text: "Choose a place to explore. Please confirm access locally before visiting.",
      destinations: matches.length ? matches : places,
      href: "/explore",
      link: "Explore destinations",
    };
  }
  if (/map|direction|coordinate/.test(query))
    return {
      text: siteConfig.mapCenter.note,
      href: "/maps",
      link: "Open the map",
    };
  if (/event|fiesta|festival/.test(query))
    return {
      text: "Check the events page for listings and verification notes. To contribute, type “Share an event”.",
      href: "/events",
      link: "Browse events",
    };
  if (/business|shop|food|eat|stay|hotel/.test(query))
    return {
      text: "Explore local listings or type “List my business” to send one for review.",
      href: "/discover-local",
      link: "Discover local businesses",
    };
  if (/culture|tradition|heritage|story|stories/.test(query))
    return {
      text: "The cultural archive includes local traditions, food and community stories.",
      href: "/culture",
      link: "Explore the archive",
    };
  if (/quezon|bukidnon|about/.test(query))
    return {
      text: "Quezon is a municipality in Bukidnon, Northern Mindanao. Discover Quezon is an independent community guide.",
      href: "/about",
      link: "Learn about Quezon",
    };
  return {
    text: "I can answer questions from the Quezon guide about destinations, barangays, events and local businesses. Try “Where can I visit?” or send your question to the team.",
  };
}
