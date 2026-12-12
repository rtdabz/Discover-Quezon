import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getStoryPhoto } from "@/data/culture-gallery";
import { articlesData } from "@/data/editorial";
import { VerificationBadge } from "@/components/cards/verification-badge";

export async function generateStaticParams() {
  return articlesData.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: "Story Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) notFound();
  const photo = getStoryPhoto(article);

  return (
    <article className="mx-auto max-w-3xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/stories"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Stories
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-accent-heritage">
          {article.section}
        </span>
        <VerificationBadge
          status={article.verificationStatus}
          isDemonstration={article.isDemonstration}
        />
      </div>

      <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-primary sm:text-4xl">
        {article.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-border pb-4 text-xs text-muted-foreground">
        <span>By {article.authorName}</span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {article.readTimeMinutes} min read
        </span>
        <span>Updated by {article.updatedByName}</span>
      </div>

      {photo && (
        <figure className="mt-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-surface-hover">
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              preload
              sizes="(min-width: 48rem) 44rem, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
          {photo.credit && (
            <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {photo.caption}{" · Photo by "}
              <a href={photo.credit.sourceUrl} className="underline underline-offset-2">{photo.credit.author}</a>
              {" · "}
              <a href={photo.credit.license.href} className="underline underline-offset-2">{photo.credit.license.label}</a>
              {" · Resized and cropped"}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground">
        {article.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 rounded-md border border-border bg-surface p-5 text-xs text-muted-foreground">
        <p>
          <strong className="text-foreground">Source Reference:</strong>{" "}
          {article.sourceReference}
        </p>
        {article.sourceLinks && (
          <ul className="mt-2 space-y-1">
            {article.sourceLinks.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="text-primary underline underline-offset-2">{source.label}</a>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-1">
          <strong className="text-foreground">Last Verified:</strong>{" "}
          {article.lastVerifiedAt ?? "Pending verification"}
        </p>
      </div>
    </article>
  );
}
