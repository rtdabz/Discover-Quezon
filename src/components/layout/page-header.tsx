import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ImageCredit } from "@/types/content";

export function PageHeader({
  eyebrow, title, accent, description, breadcrumbLabel, photo, children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  breadcrumbLabel: string;
  photo?: { src: string; caption: string; position?: string; credit?: ImageCredit };
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-media-deep text-on-media">
      {photo ? (
        <>
          <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-3/5">
            <Image src={photo.src} alt={photo.caption} fill preload sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover" style={{ objectPosition: photo.position }} />
          </div>
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-media-deep/95 to-media-deep/50 md:from-media-deep md:from-40% md:via-media-deep/65 md:via-55% md:to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-[repeating-radial-gradient(ellipse_at_95%_140%,transparent_0_22px,#ffffff12_23px_24px,transparent_25px_30px),linear-gradient(115deg,#102e39,#2d5877)]" />
      )}
      <div className="mx-auto max-w-7xl px-5 pt-7 pb-7 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight className="size-3.5" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>
        <div className={photo ? "mt-12 mb-8 sm:mt-16" : "mt-7"}>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
            <span className="h-px w-10 bg-current" /> {eyebrow}
          </p>
          <h1 className="mt-4 font-editorial text-[clamp(3rem,6vw,5.75rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            {title} <em className="text-on-media-accent">{accent}</em>
          </h1>
          <p className={`mt-4 leading-relaxed text-pretty text-on-media-muted sm:text-lg ${photo ? "max-w-md md:max-w-[48%]" : "max-w-2xl"}`}>
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          {children}
          {photo?.credit && (
            <p className="rounded-md bg-media-deep/80 px-2 py-1 text-[11px]">
              <a className="underline" href={photo.credit.sourceUrl}>{photo.credit.author}</a>
              {" · "}<a className="underline" href={photo.credit.license.href}>{photo.credit.license.label}</a> · Cropped
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
