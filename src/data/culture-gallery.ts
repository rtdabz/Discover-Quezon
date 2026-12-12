import type { ArticleRecord, ImageCredit } from "@/types/content";
import { destinationShowcaseMedia, showcasePhotoLicense } from "./destination-showcase-media";
import { articlesData } from "./editorial";

type CulturePhoto = {
  src: string;
  caption: string;
  position?: string;
  credit?: ImageCredit;
};

type StoryMedia = { featured: CulturePhoto; additional?: CulturePhoto[] };

export type CultureGalleryEntry = Pick<ArticleRecord, "id" | "slug" | "title" | "excerpt" | "section" | "verificationStatus" | "readTimeMinutes"> & {
  href: string;
  photos: [CulturePhoto, ...CulturePhoto[]];
};

const overview = destinationShowcaseMedia["overview-nature-and-culture-park"]?.photo;
const photoLicense = { href: showcasePhotoLicense, label: "CC BY-SA 4.0" };

// Gallery media illustrates the existing stories without changing their editorial records.
const storyMedia: Partial<Record<string, StoryMedia>> = {
  "respectful-stewardship-indigenous-heritage": {
    featured: {
      src: "/images/culture-sunggod-ta-kamangga.webp",
      caption: "Sunggod Ta Kamangga in Quezon, Bukidnon",
      position: "52% 34%",
      credit: {
        author: "Theglennpalacio",
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunggod_Ta_Kamangga.jpg",
        license: photoLicense,
      },
    },
  },
  "documenting-quezon-bukidnon-independent-approach": overview && {
    featured: {
      src: overview.src,
      caption: "Highland view from Overview Park, Quezon, Bukidnon",
      position: "50% 53%",
      credit: { author: overview.author, sourceUrl: overview.sourceUrl, license: photoLicense },
    },
  },
};

export function getStoryPhoto(article: ArticleRecord): CulturePhoto | undefined {
  const { slug, imageUrl, imageCredit } = article;
  const featured = storyMedia[slug]?.featured;
  if (featured) return featured;
  if (!imageUrl) return;
  return {
    src: imageUrl,
    caption: imageCredit?.caption ?? article.title,
    position: imageCredit?.position,
    credit: imageCredit,
  };
}

export function getCultureGalleryEntries(): CultureGalleryEntry[] {
  return articlesData
    .filter(({ section, publicationStatus, isDemonstration }) =>
      (section === "Culture" || section === "Stories") && publicationStatus === "PUBLISHED" && !isDemonstration,
    )
    .sort((a, b) => Number(b.section === "Culture") - Number(a.section === "Culture"))
    .flatMap((article): CultureGalleryEntry[] => {
      const { id, slug, title, excerpt, section, verificationStatus, readTimeMinutes } = article;
      const media = storyMedia[slug];
      const featured = getStoryPhoto(article);
      return featured?.credit ? [{
        id, slug, title, excerpt, section, verificationStatus, readTimeMinutes,
        href: `/stories/${slug}`,
        photos: [featured, ...(media?.additional ?? [])],
      }] : [];
    });
}
