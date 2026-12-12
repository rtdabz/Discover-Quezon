import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { BusinessDirectory } from "@/components/sections/business-directory";
import { businessesData } from "@/data/editorial";

export const metadata: Metadata = {
  title: "Discover Local",
  description:
    "Browse the Quezon, Bukidnon business directory preview or submit a café, restaurant, accommodation, shop, or service for review.",
};

export default function DiscoverLocalPage() {
  const businesses = businessesData.filter((business) => business.publicationStatus === "PUBLISHED");

  return (
    <div className="bg-background">
      <header className="relative isolate overflow-hidden bg-[#301d16] text-on-media">
        {/* Illustrative photography, https://images.unsplash.com/photo-1442512595331-e89e73853f31 */}
        <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-3/5">
          <Image
            src="/images/local-coffee.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover object-[62%_48%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#301d16]/95 to-[#301d16]/65 md:from-[#301d16] md:from-40% md:via-[#301d16]/60 md:via-53% md:to-transparent" />
        <div className="mx-auto max-w-7xl px-5 pt-7 pb-14 sm:px-8 sm:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page">Discover Local</span>
          </nav>
          <div className="mt-12 sm:mt-16">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Quezon, Bukidnon
            </p>
            <h1 className="mt-5 font-editorial text-[clamp(3.5rem,7vw,6.75rem)] leading-[1.04] font-semibold tracking-tight">
              Discover <em className="text-on-media-accent">Local</em>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-on-media-muted md:max-w-[48%] lg:text-lg">
              Own a café, restaurant, inn, or shop in Quezon? Share your location,
              hours, and contact details for the community directory.
            </p>
            <Link
              href="/contact?type=business#submission"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-on-media-accent px-6 text-sm font-semibold text-media-deep transition-colors hover:bg-on-media"
            >
              Submit your business <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </header>
      <BusinessDirectory businesses={businesses} />
    </div>
  );
}
