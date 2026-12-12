import { siteConfig } from "@/config/site";
import { barangayDirectory, barangaysData } from "@/data/barangays";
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
  lang?: "ceb" | "en";
  href?: string;
  link?: string;
  topic?: Topic;
  destinations?: typeof destinationsData;
  barangays?: typeof barangayDirectory;
};

const places = destinationsData.filter(
  (place) => place.publicationStatus === "PUBLISHED",
);

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bmount\b/g, "mt")
    .replace(/\bsanta cruz\b/g, "sta cruz")
    .replace(/\bblue water\b/g, "bluewater")
    .trim();
}

const greeting =
  /^(?:hi+|hey+|hell?o+|hai|maayong (?:adlaw|buntag|udto|hapon|gabii?)|maayung (?:adlaw|buntag|hapon|gabii?)|good (?:morning|afternoon|evening)|k[ua]musta(?: ka)?|musta(?: ka)?)(?:\s+(?:po|there|bot|assistant|bai|idol|friend|quezon))?$/;
const bisayaWords =
  /\b(asa|asay|aha|diin|unsa|unsay|unsang|unsaon|giunsa|ngano|kanus a|kanusa|kinsa|kinsay|pila|pilay|tagpila|naa|naay|wala|ko|ka|ta|mi|ang|sa|ug|og|nga|mga|diri|diha|adto|didto|nindot|chada|lami|gusto|ganahan|pwede|palihog|salamat|maayong|maayung|bisaya|binisaya|sugboanon|busay|bukid|langob|suba|laag|laagan|molaag|mulaag|manglaag|suroyan|kan anan|kananan|mokaon|kaon|pista|kultura|kasaysayan|mapa|tindahan|negosyo|puy anan|lumolupyo|sensus|populasyon|nagpuyo|malaagan|makalaag|suroy|adtoan|maadtoan|bisitahan|mukaon|mangaon|pagkaon|kape|matulgan|kalihokan|pestibal|tradisyon|istorya|sugilanon|bayad|abri|abre|oras|hain)\b/;

export function answer(question: string, previous?: Reply): Reply {
  const query = normalize(question).replace(
    /^(?:hi+|hell?o+|hey+|maayong (?:adlaw|buntag|hapon|gabii?)) (?=asa|unsa|pila|naa|where|how|what|kumusta|musta)/,
    "",
  );
  const ceb =
    greeting.test(query) ||
    bisayaWords.test(query) ||
    (previous?.lang === "ceb" &&
      !/\b(what|how|where|when|who|which|tell me|english|thank you)\b/.test(
        query,
      ));
  return { ...respond(query, ceb, previous), lang: ceb ? "ceb" : "en" };
}

function respond(query: string, ceb: boolean, previous?: Reply): Reply {
  const fallback = {
    text: ceb
      ? "Pasayloa ko, wala koy tubag ana sa Discover Quezon. Pwede ka mangutana og “Asa ta makalaag?” o “Pila ka barangay ang naa sa Quezon?”"
      : "I can help you explore **Quezon, Bukidnon**! My information is focused on this municipality, including its tourist attractions, waterfalls, barangays, local businesses, events, culture, and heritage.\n\nFeel free to ask me anything about Quezon!",
  };
  const mentions = (name: string) =>
    (" " + query + " ").includes(" " + normalize(name) + " ");
  if (
    /\b(quezon city|quezon province|province of quezon|metro manila)\b/.test(
      query,
    )
  )
    return fallback;
  if (greeting.test(query)) {
    const hello = /musta/.test(query)
      ? "Maayo ra, salamat!"
      : "Hi! Maayong adlaw!";
    return { text: hello + " 😊 Unsay akong ikatabang nimo karon?" };
  }
  if (
    /^(?:(?:daghan|daghang|dako kaayong) )?(?:salamat|thanks?|thank you|ty)(?: (?:kaayo|bai|po|jud|gyud|so much))*$/.test(
      query,
    )
  )
    return {
      text: ceb
        ? "Walay sapayan! 😊 Amping sa imong paglaag sa Quezon!"
        : "You’re welcome! Enjoy exploring Quezon.",
    };
  if (
    /^(?:kinsa (?:ka|man ka)|who are you|help|what can you do|unsay imong matabang)$/.test(
      query,
    )
  )
    return {
      text: ceb
        ? "Ako ang imong kauban sa Discover Quezon! Makatabang ko pagpangita og malaagan, mga barangay ug kalihokan sa Quezon, Bukidnon."
        : "I’m your Discover Quezon guide. Ask me about places to visit, barangays or local events. Pwede ra pud mag-Bisaya!",
    };
  if (
    /^(?:bisaya|binisaya|(?:kabalo|kahibalo|pwede) (?:ka )?(?:mag ?|mo ?|ug |og )?(?:bisaya|binisaya))$/.test(
      query,
    )
  )
    return {
      text: "Oo, pwede ra ta mag-Bisaya! Unsay gusto nimong mahibal-an bahin sa Quezon?",
    };
  const sharing =
    /\b(share|submit|send|add|post|list my|report|suggest|upload|register|contribute)\b/.test(
      query,
    );
  if (/\b(correct|correction|wrong|incorrect|fix|outdated)\b/.test(query)) {
    return { text: "Let’s correct the guide.", topic: "correction" };
  }
  if (
    (sharing &&
      /\b(business|shop|store|listing|event|fiesta|festival|place|destination|coordinate|location|story|stories|photo|update|inquiry)\b/.test(
        query,
      )) ||
    /\b(contact|email|message the team)\b/.test(query)
  ) {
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

  const fee = /\b(fees?|entrance|bayad|tagpila|how much)\b/.test(query);
  const hours = /\b(hours|open|close|abre|abri|bukas|sirado|oras)\b/.test(
    query,
  );
  const namedPlace = places.find(
    ({ name }) =>
      mentions(name) ||
      (name.startsWith("Overview") && mentions("overview park")),
  );
  const followUp =
    /^(?:pila|tagpila|asa na|asa dapit|where is it|how much|(?:pila|pilay|unsa|unsay|what is|how much is|what are|when is it|is it)? ?(?:ang |the )?(?:entrance(?: fee)?|fee|bayad|opening hours|hours|open|abri|abre|oras)(?: didto| diha| ana| karon| today)?)$/.test(
      query,
    );
  const place =
    namedPlace ??
    (followUp && previous?.destinations?.length === 1
      ? previous.destinations[0]
      : undefined);
  if (place) {
    const location = place.barangayName
      ? "Barangay " + place.barangayName + ", Quezon"
      : "Quezon, Bukidnon";
    let text = ceb
      ? `Ang ${place.name} naa sa ${location}. Pangutana una sa lokal nga komunidad kon pwede ba mosulod.`
      : place.description;
    if (fee || hours || query === "pila") {
      const askFee = fee || query === "pila";
      const value = askFee ? place.entranceFee : place.openingHours;
      const detail = askFee
        ? "entrance fee"
        : ceb
          ? "oras sa pag-abli"
          : "opening hours";
      text = value
        ? `${place.name} · ${detail} — ${value}`
        : ceb
          ? `Wala pa makumpirma ang ${detail} sa ${place.name}. Pangutana una sa nagdumala sa lugar sa dili pa ka moadto.`
          : `I don’t have confirmed ${detail} for ${place.name}. Please check with the site before visiting.`;
    }
    return {
      text,
      destinations: [place],
    };
  }

  const barangay = barangaysData.find(
    ({ name, publicationStatus }) =>
      publicationStatus === "PUBLISHED" && mentions(name),
  );
  if (barangay) {
    const population = barangay.population2024?.toLocaleString("en-US");
    return {
      text:
        ceb && population
          ? `Sa sensus sa 2024, ${population} ka tawo ang nagpuyo sa Barangay ${barangay.name}, Quezon.`
          : [
              population &&
                `${barangay.name} had ${population} residents in 2024.`,
              barangay.summary,
            ]
              .filter(Boolean)
              .join(" "),
      href: "/community#barangay-" + barangay.slug,
      link: (ceb ? "Tan-awa ang " : "View ") + barangay.name,
    };
  }
  if (/\b(barangays?|brgy|villages?)\b/.test(query)) {
    return {
      text: ceb
        ? `Naay ${barangayDirectory.length} ka barangay sa Quezon. Pili lang sa lista aron makita ang detalye sa matag barangay.`
        : `Select any of Quezon’s ${barangayDirectory.length} barangays to view its profile.`,
      barangays: barangayDirectory,
      href: "/community#barangays",
      link: ceb ? "Tan-awa ang tanang barangay" : "Browse the directory",
    };
  }
  if (
    /population|people live|census|populasyon|lumolupyo|nagpuyo|ka tawo|sensus/.test(
      query,
    )
  ) {
    return {
      text: ceb
        ? `Sumala sa sensus sa PSA sa 2024, ${siteConfig.psa2024Population.toLocaleString("en-US")} ka tawo ang nagpuyo sa Quezon, Bukidnon.`
        : "Quezon had " +
          siteConfig.psa2024Population.toLocaleString("en-US") +
          " residents in the 2024 PSA census.",
      href: "/about",
      link: ceb ? "Bahin sa Quezon" : "About Quezon",
    };
  }
  if (/\b(maps?|mapa|directions?|coordinates?)\b/.test(query))
    return {
      text: ceb
        ? "Ania ang mapa sa Quezon. Banabana ra ang pipila ka lokasyon, busa kumpirmaha una ang dalan sa dili pa molarga."
        : siteConfig.mapCenter.note,
      href: "/maps",
      link: ceb ? "Ablihi ang mapa" : "Open the map",
    };
  if (/\b(events?|fiestas?|festivals?|pista|kalihokan|pestibal)\b/.test(query))
    return {
      text: ceb
        ? "Tan-awa dinhi ang mga kalihokan sa Quezon. Kumpirmaha una ang petsa ug lugar sa nag-organisa."
        : "Check the events page for listings and verification notes. To contribute, type “Share an event”.",
      href: "/events",
      link: ceb ? "Mga kalihokan" : "Browse events",
    };
  if (
    /\b(business(es)?|shops?|food|eat|stay|hotels?|restaurants?|cafes?|dining|lodging|kan anan|kananan|kaon|mokaon|mukaon|mangaon|makaon|pagkaon|kape|tindahan|negosyo|matulgan|kapuy an|puy anan)\b/.test(
      query,
    )
  )
    return {
      text: ceb
        ? "Ania ang listahan sa mga negosyo sa Quezon. Naay mga pananglitan lang sa lista, busa susiha una ang detalye sa dili pa moadto."
        : "Explore local listings or type “List my business” to send one for review.",
      href: "/discover-local",
      link: ceb ? "Tan-awa ang mga negosyo" : "Discover local businesses",
    };
  const category = query
    .replace(/\bbusay\b/g, "waterfall")
    .replace(/\bbukid\b/g, "mountain")
    .replace(/\blangob\b/g, "cave")
    .replace(/\bsuba\b/g, "river")
    .match(
      /\b(waterfalls?|falls|caves?|mountains?|peaks?|shrines?|rivers?|canyons?|parks?)\b/,
    )?.[0];
  if (
    category ||
    /\b(visit|places?|explore|tourism|tourist|attractions?|destinations?|laag|laagan|malaagan|makalaag|molaag|mulaag|manglaag|suroyan|suroy|adtoan|maadtoan|bisitahan|moadto|muadto|spots?|sights|things to do|where to go)\b/.test(
      query,
    )
  ) {
    const term = category?.replace(/s$/, "");
    const matches = term
      ? places.filter(({ name, category }) =>
          (name + " " + category).toLowerCase().includes(term),
        )
      : places;
    const intro =
      term === "waterfall"
        ? "Mga busay sa among giya: " +
          matches.map((p) => p.name).join(", ") +
          "."
        : "Ania ang pipila ka lugar sa Quezon. Asa ani ang ganahan nimong adtoan?";
    return {
      text: ceb
        ? intro + " Kumpirmaha una kon pwede ba mosulod."
        : "Choose a place to explore. Please confirm access locally before visiting.",
      destinations: matches,
      href: "/explore",
      link: ceb ? "Tan-awa ang mga malaagan" : "Explore destinations",
    };
  }
  if (
    /\b(culture|traditions?|heritage|story|stories|kultura|tradisyon|kasaysayan|istorya|sugilanon)\b/.test(
      query,
    )
  )
    return {
      text: ceb
        ? "Makabasa ka dinhi og mga sugilanon bahin sa tradisyon, pagkaon ug kinabuhi sa mga taga-Quezon."
        : "The cultural archive includes local traditions, food and community stories.",
      href: "/culture",
      link: ceb ? "Susihon ang kultura" : "Explore the archive",
    };
  if (
    /^(?:(?:tell me about|about|where is|what is|asa|asa dapit|hain|unsa|unsa ang|asa ang|asa nahimutang ang|asa dapit ang) )?(?:discover )?quezon(?: bukidnon)?(?: located)?$/.test(
      query,
    )
  )
    return {
      text: ceb
        ? "Ang Quezon usa ka munisipyo sa lalawigan sa Bukidnon, sa Amihanang Mindanao."
        : "Quezon is a municipality in Bukidnon, Northern Mindanao. Discover Quezon is an independent community guide.",
      href: "/about",
      link: ceb ? "Bahin sa Quezon" : "Learn about Quezon",
    };
  return fallback;
}
