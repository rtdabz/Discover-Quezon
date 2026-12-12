import type { BarangayRecord } from "@/types/content";
import { slugify } from "@/lib/utils";

// Keep PSA order stable for existing seed IDs and directory links.
export const barangayCensusUrl = "https://psa.gov.ph/classification/psgc/barangays/1001317000";

const profiles = [
  {
    name: "Butong", classification: "Urban", population2024: 14630,
    summary: "Butong borders Dologon and Panadtalan in neighboring Maramag. Home to about one in eight Quezon residents in 2024, Butong was the municipality’s second most populous barangay after Poblacion.",
  },
  {
    name: "Cebole", classification: "Rural", population2024: 1769,
    summary: "Cebole shares borders with Kiburiao, Pinilayan and Mibantang. Its population rose from 1,689 in 2020 to 1,769 in 2024, passing its 2015 count of 1,749.",
  },
  {
    name: "Delapa", classification: "Rural", population2024: 3398,
    summary: "Delapa neighbors Salawagan, San Roque and Lipa. The barangay grew by 152 residents between the 2020 and 2024 censuses, after an increase of 55 in the previous five years.",
  },
  {
    name: "Dumalama", classification: "Rural", population2024: 1030,
    summary: "Dumalama borders Mahayag, Magsaysay, Kipaypayon, Lumintao and Merangeran. Its population passed 1,000 in the 2020 census and grew by another 26 residents by 2024.",
  },
  {
    name: "C-Handumanan", classification: "Rural", population2024: 1189,
    summary: "C-Handumanan lies where Quezon meets both Kitaotao and Don Carlos. On the Quezon side, its neighbors are Kiburiao and Minsamongan.",
  },
  {
    name: "Cawayan", classification: "Rural", population2024: 1323,
    summary: "Cawayan shares a boundary with two of Quezon’s urban barangays, Libertad and Salawagan. Its population grew by 9.5% between 2020 and 2024.",
  },
  {
    name: "Kiburiao", classification: "Rural", population2024: 4636,
    summary: "Kiburiao borders Balangigay and East Dalurong in Kitaotao. In 2024 it was Quezon’s most populous rural barangay, with 106 more residents than Lumintao.",
  },
  {
    name: "Kipaypayon", classification: "Rural", population2024: 1486,
    summary: "Kipaypayon has four neighbors within Quezon, namely Dumalama, Lumintao, Magsaysay and Merangeran. Its population rose by 55 between 2020 and 2024 but remained below its 2015 count of 1,726.",
  },
  {
    name: "Libertad", classification: "Urban", population2024: 4023,
    summary: "Libertad adjoins Poblacion and Salawagan. It was the least populous of Quezon’s five urban barangays in 2024, when its census count passed 4,000.",
  },
  {
    name: "Linabo", classification: "Rural", population2024: 2142,
    summary: "Linabo borders Palacapao, Lipa and Santa Filomena. Its population changed little from 2015 to 2020, then grew by nearly 15% over the next four years.",
  },
  {
    name: "Lipa", classification: "Rural", population2024: 1312,
    summary: "Lipa shares boundaries with six other Quezon barangays, including Palacapao, Puntian and Sta. Cruz. The 2024 census counted 14 more residents than in 2020.",
  },
  {
    name: "Lumintao", classification: "Rural", population2024: 4530,
    summary: "Lumintao extends to the boundaries of Valencia City and San Fernando. Within Quezon, only Kiburiao had a larger rural population in 2024.",
  },
  {
    name: "Magsaysay", classification: "Rural", population2024: 2473,
    summary: "Magsaysay neighbors Dumalama, Kipaypayon and Santa Filomena. Its population grew from 2,084 in 2015 to nearly 2,500 in 2024.",
  },
  {
    name: "Mahayag", classification: "Rural", population2024: 1575,
    summary: "Mahayag borders both Poblacion and Libertad. Its population rose by 112 between 2020 and 2024, bringing it within 19 residents of its 2015 count.",
  },
  {
    name: "Manuto", classification: "Rural", population2024: 2422,
    summary: "Manuto shares a boundary with Poblacion and Salawagan as well as the smaller communities of San Isidro and Minsamongan. It grew by 108 residents between 2020 and 2024.",
  },
  {
    name: "Merangeran", classification: "Rural", population2024: 4397,
    summary: "Merangeran borders four of Quezon’s five urban barangays, including Butong and Poblacion. PhilAtlas lists it under the spelling Merangerang.",
  },
  {
    name: "Mibantang", classification: "Rural", population2024: 2482,
    summary: "Mibantang borders Salawagan, Delapa and Cebole. The 2024 census counted 2,482 residents, just seven more than in 2015.",
  },
  {
    name: "Minongan", classification: "Rural", population2024: 2222,
    summary: "Minongan neighbors Libertad, Cawayan and Santa Filomena. Its population crossed 2,000 between the 2015 and 2020 censuses and grew by another 114 by 2024.",
  },
  {
    name: "Minsamongan", classification: "Rural", population2024: 997,
    summary: "Minsamongan borders San Antonio East in Don Carlos. Along with neighboring San Isidro, it was one of only two Quezon barangays with fewer than 1,000 residents in 2024.",
  },
  {
    name: "Paitan", classification: "Rural", population2024: 4230,
    summary: "Paitan shares borders with Valencia City and Maramag. Its neighbors within Quezon are Butong, Lumintao and Merangeran.",
  },
  {
    name: "Palacapao", classification: "Rural", population2024: 3435,
    summary: "Palacapao lies on Quezon’s boundary with Kitaotao, next to Digongan, Sinuda and Kahusayan. On the Quezon side it borders Linabo, Lipa and Puntian.",
  },
  {
    name: "Pinilayan", classification: "Rural", population2024: 1450,
    summary: "Pinilayan borders Cebole, Delapa, Kiburiao, Mibantang and Sta. Cruz. Its population increased by 340 between 2015 and 2024, with most of that growth occurring before 2020.",
  },
  {
    name: "Poblacion", classification: "Urban", population2024: 17430,
    summary: "Poblacion, also known as Kiokong, is Quezon’s most populous barangay. About 15% of the municipality’s residents lived here in 2024.",
  },
  {
    name: "Puntian", classification: "Rural", population2024: 2889,
    summary: "Puntian borders East Dalurong and Kahusayan in Kitaotao. Within Quezon it shares boundaries with Kiburiao, Lipa, Palacapao and Sta. Cruz.",
  },
  {
    name: "Salawagan", classification: "Urban", population2024: 8731,
    summary: "Salawagan adjoins Poblacion and Libertad. In 2020, just three residents separated Salawagan and San Jose in the census. By 2024, San Jose had 730 more residents.",
  },
  {
    name: "San Isidro", classification: "Rural", population2024: 742,
    summary: "San Isidro borders Camp I in Maramag and Kibatang in Don Carlos. It was Quezon’s least populous barangay in 2024, with 23 more residents than in 2020.",
  },
  {
    name: "San Jose", classification: "Urban", population2024: 9461,
    summary: "San Jose borders Butong and Poblacion, the only two Quezon barangays with larger populations in 2024. Across the municipal boundary it neighbors North and South Poblacion in Maramag.",
  },
  {
    name: "San Roque", classification: "Rural", population2024: 2019,
    summary: "San Roque neighbors Cawayan, Delapa and Linabo. Its population grew by 255 between 2020 and 2024, taking it past 2,000 residents.",
  },
  {
    name: "Sta. Cruz", classification: "Rural", population2024: 2247,
    summary: "Sta. Cruz, spelled Santa Cruz in PhilAtlas, borders Kiburiao, Lipa and Puntian. Its population rose slightly after 2020 but remained below its 2015 count of 2,442.",
  },
  {
    name: "Santa Filomena", classification: "Rural", population2024: 2077,
    summary: "Santa Filomena borders San Fernando, where its neighbors include Cayaga, Durian and Kalagangan. Within Quezon it adjoins Lumintao, Magsaysay, Minongan, Cawayan and Linabo.",
  },
  {
    name: "Minsalirak", classification: "Rural", population2024: 1774,
    summary: "Minsalirak shares a boundary with Camp I in Maramag. Its four neighbors within Quezon are Manuto, Poblacion, San Isidro and San Jose.",
  },
] satisfies Pick<BarangayRecord, "name" | "classification" | "population2024" | "summary">[];

export const barangaysData: BarangayRecord[] = profiles.map((profile, index) => {
  const slug = slugify(profile.name);
  const atlasSlug = slug === "merangeran" ? "merangerang" : slug === "sta-cruz" ? "santa-cruz" : slug;

  return {
    ...profile,
    id: `brgy-${index + 1}`,
    psgcOrder: index + 1,
    slug,
    verificationStatus: "VERIFIED",
    publicationStatus: "PUBLISHED",
    sourceReference: `https://www.philatlas.com/mindanao/r10/bukidnon/quezon/${atlasSlug}.html`,
    lastVerifiedAt: "2026-12-12",
  };
});

export const barangayDirectory = barangaysData
  .filter(({ publicationStatus }) => publicationStatus === "PUBLISHED")
  .map(({ name, slug }) => ({ name, slug }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
