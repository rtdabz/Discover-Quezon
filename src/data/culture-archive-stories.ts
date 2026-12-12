import type { ArticleRecord } from "@/types/content";

const editorial = {
  authorName: "Discover Quezon Editorial",
  updatedByName: "Discover Quezon Editorial",
  publishedAt: "2026-12-09",
  lastVerifiedAt: "2026-12-09",
  publicationStatus: "PUBLISHED",
  verificationStatus: "VERIFIED",
  isDemonstration: false,
  readTimeMinutes: 1,
} as const;

const ccBySa4 = { href: "https://creativecommons.org/licenses/by-sa/4.0/", label: "CC BY-SA 4.0" };
const ccBySa3 = { href: "https://creativecommons.org/licenses/by-sa/3.0/", label: "CC BY-SA 3.0" };

export const cultureArchiveStories: ArticleRecord[] = [
  {
    ...editorial,
    id: "art-archive-quezon-founding",
    slug: "quezon-founding-in-the-public-record",
    section: "Culture",
    title: "Quezon’s Founding in the Public Record",
    excerpt: "The 1966 law that formed the municipality and named Kiokong as its seat of government.",
    content: [
      "Republic Act No. 4802, approved on June 18, 1966, established Quezon as a separate municipality in Bukidnon. The law formed the municipality from settlements formerly under Maramag and Dangcagan and placed its seat of government in Kiokong.",
      "The act preserves a snapshot of the names used in the founding record, including Kiburiao, San Jose, Paitan, and Lumintao. For readers tracing a place name in family or community records, the statute records the jurisdiction at the time of Quezon’s creation. The photograph shows the municipal hall in 2020.",
    ],
    imageUrl: "/images/culture-municipal-hall.webp",
    imageCredit: {
      caption: "Quezon Municipal Hall, photographed in 2020",
      position: "50% 53%",
      author: "QuezonBukidnonLGU",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Quezon_Municipal.jpg",
      license: ccBySa4,
    },
    sourceReference: "Republic Act No. 4802 and the Bukidnon Statistical Yearbook",
    sourceLinks: [
      { label: "Republic Act No. 4802, founding law", url: "https://www.lawphil.net/statutes/repacts/ra1966/ra_4802_1966.html" },
      { label: "Bukidnon Statistical Yearbook, municipality creation dates", url: "https://bukidnon.gov.ph/wp-content/uploads/2025/10/BUK-SYB-2025-2024-Data.pdf#page=19" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-binaki",
    slug: "binaki-bukidnons-steamed-corn-cake",
    section: "Culture",
    title: "Binaki, Bukidnon’s Steamed Corn Cake",
    excerpt: "A regional snack that shows how corn figures in the everyday food traditions of Bukidnon and Northern Mindanao.",
    content: [
      "Binaki is a steamed corn cake associated with Northern Mindanao. The National Museum includes it in its survey of Filipino corn snacks, and the Department of Tourism’s Northern Mindanao office features it in its Bukidnon food coverage.",
      "The National Museum describes a preparation based on ground yellow corn. In its coverage of Filipino corn snacks, binaki sits alongside other ways of preparing corn, giving readers a starting point for exploring how the same crop appears in distinct regional food traditions.",
    ],
    imageUrl: "/images/culture-binaki.webp",
    imageCredit: {
      caption: "Binaki, a steamed corn cake",
      position: "47% 50%",
      author: "7Belle7",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:%22Binaki%22_or_Steamed_corn_cake.jpg",
      license: ccBySa4,
    },
    sourceReference: "National Museum of the Philippines and Department of Tourism Northern Mindanao",
    sourceLinks: [
      { label: "National Museum of the Philippines, Filipino Corn Snacks", url: "https://www.nationalmuseum.gov.ph/2022/09/02/rice-and-corn-week-filipino-corn-snacks/" },
      { label: "Department of Tourism Northern Mindanao, Bukidnon food", url: "https://dotregion10.com/category/bukidnon_parent/bukidnon_food/" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-kiokong",
    slug: "climbing-at-kiokong-white-rock-wall",
    section: "Stories",
    title: "Climbing at the Kiokong White Rock Wall",
    excerpt: "An archival photograph of the 2019 climbing festival shows how the limestone wall became part of Quezon’s outdoor story.",
    content: [
      "The Tourism Promotions Board lists the Kiokong White Rock Wall in Quezon, Bukidnon, as a climbing destination and describes its vertical bivouac, which involves camping on the rock face. An archival photograph by Ljegayquezbuk shows a sport climber at the wall during the 2019 climbing festival.",
      "The photograph documents an organized event at the site. It provides context for the wall’s place in the climbing community, while the destination’s current access and operating details remain matters for the local tourism office.",
    ],
    imageUrl: "/images/culture-kiokong.webp",
    imageCredit: {
      caption: "A climber on the Kiokong White Rock Wall during the 2019 festival",
      position: "50% 46%",
      author: "Ljegayquezbuk",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rock_climbing_festival_2019.jpg",
      license: ccBySa4,
    },
    sourceReference: "Tourism Promotions Board regional guide and the 2019 festival photograph",
    sourceLinks: [
      { label: "Tourism Promotions Board, Kiokong White Rock Wall", url: "https://www.tpb.gov.ph/wp-content/uploads/2023/10/REGION-10.pdf#page=3" },
      { label: "2019 rock climbing festival photograph and caption", url: "https://commons.wikimedia.org/wiki/File:Rock_climbing_festival_2019.jpg" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-pulangi",
    slug: "the-pulangi-watershed-in-quezon",
    section: "Stories",
    title: "The Pulangi Watershed in Quezon",
    excerpt: "A view of the Pulangi at San Jose puts Quezon within a river system shared by communities across Bukidnon.",
    content: [
      "Bukidnon’s Provincial Development and Physical Framework Plan places Quezon within the Upper Pulangi watershed. The river crosses municipal boundaries, and the provincial plan describes river systems as important to household water supply and agriculture, among other uses.",
      "This photograph looks out over the Pulangi in Barangay San Jose, Quezon. The local view gives a sense of scale to a watershed that the provincial plan considers across several municipalities, including Quezon, Maramag, and San Fernando.",
    ],
    imageUrl: "/images/culture-pulangi.webp",
    imageCredit: {
      caption: "The Pulangi River in San Jose, Quezon, Bukidnon",
      position: "52% 54%",
      author: "Sicnarf Evad",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pulangi_River_in_San_Jose,_Quezon.JPG",
      license: ccBySa3,
    },
    sourceReference: "Bukidnon Provincial Development and Physical Framework Plan, Upper Pulangi watershed",
    sourceLinks: [
      { label: "Province of Bukidnon, watershed areas and the Upper Pulangi", url: "https://bukidnon.gov.ph/wp-content/uploads/2025/07/Bukidnon-PDPFP-2020-2025.pdf#page=42" },
      { label: "National Power Corporation, watershed areas", url: "https://www.napocor.gov.ph/watershed-areas/" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-lowan-lowan",
    slug: "lowan-lowan-spring-in-the-municipal-archive",
    section: "Stories",
    title: "Lowan-Lowan Spring in the Municipal Archive",
    excerpt: "Quezon’s Citizen’s Charter records how the municipality administered the spring resort as a public recreation facility.",
    content: [
      "Quezon’s 2021 Citizen’s Charter includes Lowan-Lowan Spring Resort under the Municipal Enterprises Management Office. Its resort entry describes services for residents and visitors, including the rental of facilities within the grounds.",
      "Together with an archival photograph of the resort, the charter records the spring’s role as a place for public recreation in Quezon. The charter is a historical source for this story. Current operating details can be checked with the municipality.",
    ],
    imageUrl: "/images/culture-lowan-lowan.webp",
    imageCredit: {
      caption: "Lowan-Lowan Spring Resort, Quezon, Bukidnon",
      position: "54% 50%",
      author: "Ljegayquezbuk",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Lowan-lowan_spring_resort.jpg",
      license: ccBySa4,
    },
    sourceReference: "Municipality of Quezon Citizen’s Charter, Lowan-Lowan Spring Resort services",
    sourceLinks: [
      { label: "Quezon Citizen’s Charter, Lowan-Lowan Spring Resort Services", url: "https://quezonbukidnon.gov.ph/wp-content/uploads/2022/01/Municipality-of-Quezon-Bukidnon-Updated-Citizens-Charter-2021.pdf#page=56" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-bluewater-stewardship",
    slug: "bluewater-cave-and-cave-stewardship",
    section: "Stories",
    title: "Bluewater Cave and Cave Stewardship",
    excerpt: "A photograph from Quezon’s Bluewater Cave places a local landscape alongside the Philippines’ cave conservation framework.",
    content: [
      "Quezon’s tourism directory identifies Bluewater Cave as a local destination. The featured photograph by Theglennpalacio shows the water and rock formations inside the cave in Quezon, Bukidnon.",
      "The Philippines’ National Caves and Cave Resources Management and Protection Act sets a national framework for conserving caves and their resources. The act assigns the Department of Environment and Natural Resources a lead role in management and conservation. That framework gives readers a way to understand why cave sites are documented as environments as well as destinations.",
    ],
    imageUrl: "/images/showcase-bluewater-cave.webp",
    imageCredit: {
      caption: "Bluewater Cave in Quezon, Bukidnon",
      position: "59% 50%",
      author: "Theglennpalacio",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Blue_Water_Cave.jpg",
      license: ccBySa4,
    },
    sourceReference: "Quezon municipal tourism directory and the National Caves and Cave Resources Management and Protection Act",
    sourceLinks: [
      { label: "Municipality of Quezon tourism directory, Bluewater Cave", url: "https://live.quezonbukidnon.com/tourism/destination/bluewater-cave" },
      { label: "Republic Act No. 9072, cave conservation framework", url: "https://lawphil.net/statutes/repacts/ra2001/ra_9072_2001.html" },
    ],
  },
  {
    ...editorial,
    id: "art-archive-poblacion-streets",
    slug: "poblacion-from-above",
    section: "Stories",
    title: "Poblacion from Above",
    excerpt: "An aerial photograph from 2020 shows roads, homes, and fields side by side in Quezon’s Barangay Poblacion.",
    content: [
      "This aerial photograph shows a road running between homes and cultivated fields in Barangay Poblacion, Quezon. Taken on December 3, 2020, it was part of the municipality’s photo record of road concreting in Blgy. 1B.",
      "The photograph preserves a view of the neighborhood at the time of the project. Houses cluster along the roads, while open fields occupy much of the foreground.",
    ],
    imageUrl: "/images/culture-poblacion.webp",
    imageCredit: {
      caption: "Aerial view of Barangay Poblacion, Quezon, Bukidnon, in 2020",
      position: "54% 50%",
      author: "Municipality of Quezon, Bukidnon",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Blgy._1B,_Brgy._Poblacion,_Quezon,_Bukidnon_03.jpg",
      license: { href: "https://commons.wikimedia.org/wiki/Template:PD-PhilippinesGov", label: "Public domain in the Philippines" },
    },
    sourceReference: "Municipality of Quezon archive photograph, preserved by Wikimedia Commons",
    sourceLinks: [
      { label: "Archived municipal photograph and original caption", url: "https://commons.wikimedia.org/wiki/File:Blgy._1B,_Brgy._Poblacion,_Quezon,_Bukidnon_03.jpg" },
    ],
  },
];
