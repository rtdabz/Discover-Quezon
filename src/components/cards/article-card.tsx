import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ArticleRecord } from "@/types/content";
import { VerificationBadge } from "./verification-badge";

export type ArticlePreview = Pick<ArticleRecord,
  "id" | "slug" | "title" | "excerpt" | "section" | "imageUrl" | "imageCredit" |
  "verificationStatus" | "isDemonstration" | "readTimeMinutes"
>;

export function ArticleCard({ article }: { article: ArticlePreview }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:shadow-sm">
      {article.imageUrl && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-hover">
          <Image
            src={article.imageUrl}
            alt={article.imageCredit?.caption ?? article.title}
            style={{ objectPosition: article.imageCredit?.position }}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1280px) 33vw, 390px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          {article.imageCredit && (
            <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-media-deep/90 to-transparent px-4 pt-8 pb-3 text-[11px] text-on-media">
              <a href={article.imageCredit.sourceUrl} className="underline">{article.imageCredit.author}</a>
              {" · "}<a href={article.imageCredit.license.href} className="underline">{article.imageCredit.license.label}</a>
              {" · Cropped"}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent-heritage">
            {article.section}
          </span>
          <VerificationBadge
            status={article.verificationStatus}
            isDemonstration={article.isDemonstration}
          />
        </div>

        <h3 className="mt-2.5 font-editorial text-xl font-semibold leading-snug text-foreground group-hover:text-primary">
          <Link href={`/stories/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readTimeMinutes} min read
          </span>
          <Link
            href={`/stories/${article.slug}`}
            className="inline-flex items-center gap-1 font-medium text-primary hover:text-secondary"
          >
            Read story
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
