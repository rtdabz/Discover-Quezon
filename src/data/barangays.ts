import { BarangayRecord } from "@/types/content";
import { slugify } from "@/lib/utils";

const BARANGAY_NAMES: string[] = [
  "Butong",
  "Cebole",
  "Delapa",
  "Dumalama",
  "C-Handumanan",
  "Cawayan",
  "Kiburiao",
  "Kipaypayon",
  "Libertad",
  "Linabo",
  "Lipa",
  "Lumintao",
  "Magsaysay",
  "Mahayag",
  "Manuto",
  "Merangeran",
  "Mibantang",
  "Minongan",
  "Minsamongan",
  "Paitan",
  "Palacapao",
  "Pinilayan",
  "Poblacion",
  "Puntian",
  "Salawagan",
  "San Isidro",
  "San Jose",
  "San Roque",
  "Sta. Cruz",
  "Santa Filomena",
  "Minsalirak",
];

export const barangaysData: BarangayRecord[] = BARANGAY_NAMES.map((name, index) => {
  const isPoblacion = name === "Poblacion";
  return {
    id: `brgy-${index + 1}`,
    psgcOrder: index + 1,
    name,
    slug: slugify(name),
    classification: isPoblacion ? "Urban" : "Unverified",
    population2024: null,
    summary: isPoblacion
      ? "Central barangay of Quezon, Bukidnon. Detailed barangay profile and local directory entries are currently being compiled."
      : `Barangay ${name} is one of the 31 official barangays of Quezon, Bukidnon. Local profile, land area, and community directory details are pending field verification.`,
    verificationStatus: "NEEDS_REVIEW",
    publicationStatus: "PUBLISHED",
    sourceReference: "Philippine Statistics Authority (PSA) — Official Barangay List for Quezon, Bukidnon",
    lastVerifiedAt: null,
  };
});

export const barangayDirectory = barangaysData
  .filter(({ publicationStatus }) => publicationStatus === "PUBLISHED")
  .map(({ name, slug }) => ({ name, slug }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
