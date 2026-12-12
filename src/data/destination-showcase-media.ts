export type DestinationShowcaseMedia = {
  photo?: {
    src: string;
    author: string;
    sourceUrl: string;
    licenseUrl?: string;
    position?: string;
  };
  videoSrc?: string;
};

export const showcasePhotoLicense = "https://creativecommons.org/licenses/by-sa/4.0/";

function municipalPhoto(slug: string, position?: string): DestinationShowcaseMedia {
  return {
    photo: {
      src: `/images/showcase-${slug}.webp`,
      author: "Municipality of Quezon, Bukidnon",
      sourceUrl: "https://live.quezonbukidnon.com/tourism/what-to-do",
      position,
    },
  };
}

export const destinationShowcaseMedia: Partial<Record<string, DestinationShowcaseMedia>> = {
  "san-roque-falls": municipalPhoto("san-roque-falls", "42% 48%"),
  "mt-cuala-de-juan": municipalPhoto("mt-cuala-de-juan", "50% 35%"),
  "sagongsong-shrine": municipalPhoto("sagongsong-shrine", "50% 79%"),
  "pulangui-river-canyon": municipalPhoto("pulangui-river-canyon", "50% 62%"),
  "linabo-falls": municipalPhoto("linabo-falls", "44% 55%"),
  "lipa-falls": municipalPhoto("lipa-falls", "40% 52%"),
  "mt-tangulang": municipalPhoto("mt-tangulang", "50% 64%"),
  "bluewater-cave": {
    photo: {
      src: "/images/showcase-bluewater-cave.webp",
      licenseUrl: showcasePhotoLicense,
      author: "Theglennpalacio",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Blue_Water_Cave.jpg",
    },
  },
  "overview-nature-and-culture-park": {
    photo: {
      src: "/images/showcase-overview-park.webp",
      licenseUrl: showcasePhotoLicense,
      author: "Kleomarlo",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Quezon,_Bukidnon_overview.JPG",
    },
  },
};
