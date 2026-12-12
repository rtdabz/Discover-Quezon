import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { StoryIndex } from "@/components/sections/story-index";
import { articlesData } from "@/data/editorial";
import { getStoryPhoto } from "@/data/culture-gallery";

export const metadata: Metadata = {
  title: "Community Stories",
  description: "Read local history, cultural features, and accounts of life in Quezon, Bukidnon.",
};

export default function StoriesPage() {
  const articles = articlesData.filter((article) => article.publicationStatus === "PUBLISHED");
  const feature = articles.find((article) => article.slug === "climbing-at-kiokong-white-rock-wall" && !article.isDemonstration);
  const cards = articles.map((article) => {
    const photo = getStoryPhoto(article);
    return {
      id: article.id, slug: article.slug, section: article.section, title: article.title,
      excerpt: article.excerpt, readTimeMinutes: article.readTimeMinutes,
      verificationStatus: article.verificationStatus, isDemonstration: article.isDemonstration,
      imageUrl: photo?.src ?? null,
      imageCredit: photo?.credit && { ...photo.credit, caption: photo.caption, position: photo.position },
    };
  });

  return (
    <div className="bg-background">
      <PageHeader eyebrow="Editorial journal" title="Quezon" accent="Stories" breadcrumbLabel="Stories"
        photo={feature && getStoryPhoto(feature)}
        description={feature?.excerpt ?? "Local history, culture, and life in Quezon, Bukidnon."}>
        {feature && (
          <Link href={`/stories/${feature.slug}`} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-on-media-accent px-6 text-sm font-semibold text-media-deep hover:bg-on-media">
            Read the Kiokong story <ArrowUpRight className="size-4" />
          </Link>
        )}
      </PageHeader>
      <StoryIndex articles={cards} />
    </div>
  );
}
