import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  Info,
  Map as MapIcon,
  Mountain,
  MapPin,
  Waves,
} from "lucide-react";
import { samplePhotos } from "@/data/sample-photos";
import { siteConfig } from "@/config/site";
import { barangayDirectory } from "@/data/barangays";
import { getCultureGalleryEntries } from "@/data/culture-gallery";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import { destinationsData } from "@/data/destinations";
import { articlesData, businessesData, eventsData } from "@/data/editorial";
import { ArticleCard } from "@/components/cards/article-card";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { BarangayDirectory } from "@/components/sections/barangay-directory";
import { CinematicHero } from "@/components/sections/cinematic-hero";
import { CountUp } from "@/components/sections/count-up";
import { CultureStewardshipGallery } from "@/components/sections/culture-stewardship-gallery";
import { FeaturedDestinationShowcase } from "@/components/sections/featured-destination-showcase";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/sections/reveal";

import styles from "./overview.module.css";

function SamplePhoto({ slug, isDemonstration }: { slug: string; isDemonstration: boolean }) {
  const src = samplePhotos[slug];
  if (!isDemonstration || !src) return null;

  return (
    <div className="relative w-24 shrink-0 overflow-hidden rounded-lg bg-surface-subtle sm:w-36 lg:w-32 xl:w-40">
      <Image src={src} alt="" fill sizes="(min-width: 640px) 160px, 96px" className="object-cover" />
    </div>
  );
}

const EXPLORE_CATEGORIES = [
  {
    title: "Waterfalls",
    description: "San Roque Falls, Linabo Falls, and Lipa Falls",
    href: "/explore?category=Waterfalls",
    icon: Waves,
  },
  {
    title: "Mountains & Peaks",
    description: "Mt. Cuala de Juan and Mt. Tangulang",
    href: "/explore?category=Mountains%20%26%20Peaks",
    icon: Mountain,
  },
  {
    title: "Canyons & Caves",
    description: "Pulangui River Canyon and Bluewater Cave",
    href: "/explore?category=Canyons%20%26%20Rivers",
    icon: Compass,
  },
  {
    title: "Nature & Heritage",
    description: "Overview Park and Sagongsong Shrine",
    href: "/explore?category=Nature%20%26%20Culture",
    icon: MapIcon,
  },
];

export default function HomePage() {
  const featuredDestinations = destinationsData
    .filter((destination) => destination.isResearchCandidate && destination.publicationStatus === "PUBLISHED")
    .map(({ id, slug, name, category, summary, imageUrl, verificationStatus, isResearchCandidate }) => ({
      id,
      slug,
      name,
      category,
      summary,
      imageUrl,
      verificationStatus,
      isResearchCandidate,
      ...destinationShowcaseMedia[slug],
    }))
    .sort((a, b) => Number(Boolean(b.photo)) - Number(Boolean(a.photo)));
  const hasHeroVideo = existsSync(join(process.cwd(), "public", siteConfig.heroMedia.videoSrc));
  const publishedArticles = articlesData.filter((article) =>
    article.publicationStatus === "PUBLISHED" && !article.isDemonstration,
  );
  const river = publishedArticles.find((article) => article.slug === "the-pulangi-watershed-in-quezon");
  const poblacion = publishedArticles.find((article) => article.slug === "poblacion-from-above");
  const featuredArticles = publishedArticles.filter((article) => article.imageCredit).slice(0, 3);
  const previewBusinesses = businessesData.slice(0, 3);
  const upcomingEvents = eventsData.filter((e) => e.eventType === "UPCOMING");

  return (
    <div>
      {/* 2. Full-Width Cinematic Video Hero */}
      <CinematicHero hasVideo={hasHeroVideo} />

      {/* 3. Introduction to Quezon, Bukidnon */}
      <section
        id="municipal-intro"
        className={`${styles.overview} scroll-mt-24 py-14 sm:py-20`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-widest text-secondary uppercase">
                Municipality Overview
              </p>
              <h2 className="mt-3 font-editorial text-3xl leading-tight font-semibold text-balance text-primary sm:text-4xl lg:text-[2.65rem]">
                The agricultural heartland of southern Bukidnon
              </h2>
              <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                The Sayre Highway runs through Quezon, connecting communities
                across the upland farms and river valleys of Northern Mindanao.
              </p>
              <dl className="my-6 grid grid-cols-2 divide-x divide-border border-y border-border py-5">
                <div>
                  <dt className="text-xs font-medium text-muted-foreground">Population · PSA 2024</dt>
                  <dd className="mt-2 font-editorial text-3xl font-semibold text-balance text-primary sm:text-4xl sm:text-4xl">
                    <CountUp target={siteConfig.psa2024Population} />
                  </dd>
                </div>
                <div className="pl-6 sm:pl-10">
                  <dt className="text-xs font-medium text-muted-foreground">Official barangays</dt>
                  <dd className="mt-2 font-editorial text-3xl font-semibold text-balance text-primary sm:text-4xl sm:text-4xl">
                    <CountUp target={siteConfig.barangayCount} durationMs={700} />
                  </dd>
                </div>
              </dl>
              <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Read municipal profile <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            {poblacion?.imageUrl && poblacion.imageCredit && (
              <figure className="relative aspect-[3/2] overflow-hidden rounded-2xl lg:aspect-[4/3]">
                <Image
                  src={poblacion.imageUrl}
                  alt={poblacion.imageCredit.caption}
                  fill
                  sizes="(min-width: 1280px) 576px, (min-width: 1024px) 46vw, 96vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-media-deep/90 to-transparent px-5 pt-16 pb-5 text-xs text-on-media">
                  <Link href={`/stories/${poblacion.slug}`} className="mb-1 flex items-center gap-2 font-editorial text-xl font-semibold hover:underline">
                    Poblacion from above <ArrowRight className="size-4" />
                  </Link>
                  <a href={poblacion.imageCredit.sourceUrl} className="hover:underline">{poblacion.imageCredit.author}</a> · 2020
                </figcaption>
              </figure>
            )}
          </Reveal>
        </div>
      </section>

      {/* 4. Explore Categories */}
      <section className={`${styles.terrain} pt-14 pb-6 sm:pt-20`}>
        {river?.imageUrl && (
          <Image
            src={river.imageUrl}
            alt=""
            fill
            sizes="100vw"
            className="-z-2 object-cover object-center"
          />
        )}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-on-media-accent">
                Natural &amp; Cultural Sites
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-balance text-on-media sm:text-4xl">
                Explore Quezon’s landscapes
              </h2>
            </div>
            <Link
              href="/explore"
              className="text-sm font-medium text-on-media hover:underline"
            >
              Browse full directory →
            </Link>
          </Reveal>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CATEGORIES.map((category) => {
              const Icon = category.icon;
              return (
                <StaggerItem key={category.title}>
                  <Link
                    href={category.href}
                    className={`${styles.category} group block h-full rounded-xl border border-on-media/25 p-5 transition-colors duration-300 sm:p-6`}
                  >
                    <div className="flex items-center justify-between text-on-media-accent">
                      <Icon className="size-6" />
                      <ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-1" />
                    </div>
                    <h3 className="mt-4 font-editorial text-xl font-semibold text-on-media sm:mt-8">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-on-media-muted">
                      {category.description}
                    </p>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          {river?.imageUrl && river.imageCredit && (
            <p className="mt-6 text-right text-[11px] text-on-media-muted">
              Pulangi River · <a href={river.imageCredit.sourceUrl} className="underline">{river.imageCredit.author}</a>
              {" · "}<a href={river.imageCredit.license.href} className="underline">{river.imageCredit.license.label}</a>
              {" · Cropped"}
            </p>
          )}
        </div>
      </section>

      {/* 5. Featured Tourism Destinations */}
      <section className="border-b border-border bg-surface pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                Tourism Research Index
              </p>
              <h2
                id="featured-destinations-heading"
                className="mt-2 font-editorial text-3xl font-semibold text-balance text-primary sm:text-4xl"
              >
                Featured Destination Candidates
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                All listed sites are research candidates undergoing field verification.
              </p>
            </div>
            <Link
              href="/explore"
              className="text-sm font-medium text-primary transition-colors hover:text-secondary"
            >
              View all {featuredDestinations.length} candidates →
            </Link>
          </Reveal>
        </div>
        <FeaturedDestinationShowcase
          labelledBy="featured-destinations-heading"
          slides={featuredDestinations}
        />
      </section>

      {/* 6. Culture and Heritage Highlights */}
      <section aria-labelledby="culture-stewardship-heading" className={`${styles.culture} py-14 sm:py-20`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-heritage">
                Culture &amp; Stewardship
              </p>
              <h2 id="culture-stewardship-heading" className="mt-2 font-editorial text-3xl leading-tight font-semibold text-primary sm:text-4xl">
                Documenting local traditions with community consent
              </h2>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pb-1 text-sm font-medium text-primary lg:justify-end">
              <Link href="/culture" className="inline-flex items-center gap-1.5 hover:underline">
                Explore Culture &amp; Heritage <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/contact" className="hover:underline">
                Contribute Cultural Context
              </Link>
            </div>
          </Reveal>
          <CultureStewardshipGallery entries={getCultureGalleryEntries()} />
        </div>
      </section>

      {/* 7. Community Stories */}
      <section className={`${styles.journal} py-14 sm:py-20`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-heritage">
                Editorial Journal
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-balance text-primary sm:text-4xl">
                Community Stories &amp; Notes
              </h2>
            </div>
            <Link
              href="/stories"
              className="text-sm font-medium text-primary transition-colors hover:text-secondary"
            >
              Read all stories →
            </Link>
          </Reveal>

          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <StaggerItem key={article.id}>
                <ArticleCard article={article} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section aria-labelledby="barangay-heading" className="grid bg-primary text-on-media lg:grid-cols-2">
        <div className="relative isolate flex min-h-80 flex-col justify-between gap-12 overflow-hidden bg-media-deep px-5 py-10 sm:px-10 lg:py-16 lg:pl-[max(2rem,calc(50vw-38rem))]">
          {river?.imageUrl && (
            <Image
              src={river.imageUrl}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="-z-20 object-cover"
            />
          )}
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-media-deep/80 via-media-deep/25 to-media-deep/90" />
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Bukidnon, Philippines
            </p>
            <h2 id="barangay-heading" className="mt-5 font-editorial text-5xl leading-[1.04] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
              Barangays of <em className="block text-on-media-accent">Quezon</em>
            </h2>
          </div>
          {river?.imageCredit && (
            <div>
              <Link href={`/stories/${river.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                <MapPin className="size-4 text-on-media-accent" /> Pulangi River, San Jose <ArrowRight className="size-4" />
              </Link>
              <p className="mt-1 text-xs text-on-media-muted">
                <a href={river.imageCredit.sourceUrl} className="underline">{river.imageCredit.author}</a>
                {" · "}<a href={river.imageCredit.license.href} className="underline">{river.imageCredit.license.label}</a>
                {" · Cropped"}
              </p>
            </div>
          )}
        </div>
        <div className={styles.directory}>
          <BarangayDirectory barangays={barangayDirectory} />
        </div>
      </section>

      {/* 9. Local Business Highlights & 10. Upcoming Events */}
      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Local Businesses */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                  Discover Local
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-primary">
                  Local Businesses
                </h2>
              </div>
              <Link
                href="/discover-local"
                className="text-sm font-medium text-primary transition-colors hover:text-secondary"
              >
                Directory →
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {previewBusinesses.map((biz) => (
                <div
                  key={biz.id}
                  className="flex gap-4 rounded-xl border border-border bg-surface p-2.5"
                >
                  <SamplePhoto slug={biz.slug} isDemonstration={biz.isDemonstration} />
                  <div className="flex min-h-28 flex-col items-start justify-center gap-1.5 py-2 pr-2">
                    <p className="text-xs font-medium text-secondary">
                      {biz.category} &middot; {biz.barangayName ?? "Barangay unverified"}
                    </p>
                    <h3 className="font-editorial text-lg leading-tight font-semibold text-primary sm:text-xl">{biz.name}</h3>
                    <VerificationBadge status={biz.verificationStatus} isDemonstration={biz.isDemonstration} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Upcoming Events */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent-announcement">
                  Calendar
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-primary">
                  Upcoming Events
                </h2>
              </div>
              <Link
                href="/events"
                className="text-sm font-medium text-primary transition-colors hover:text-secondary"
              >
                All events →
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex gap-4 rounded-xl border border-border bg-surface p-2.5"
                >
                  <SamplePhoto slug={event.slug} isDemonstration={event.isDemonstration} />
                  <div className="flex min-h-46 flex-1 flex-col justify-center py-2 pr-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent-celebration">
                        {event.category}
                      </span>
                      <VerificationBadge
                        status={event.verificationStatus}
                        isDemonstration={event.isDemonstration}
                      />
                    </div>
                    <h3 className="mt-2 font-editorial text-lg leading-tight font-semibold text-primary sm:text-xl">
                      {event.title}
                    </h3>
                    <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                      <Calendar className="mt-0.5 size-3.5 shrink-0 text-accent-celebration" />
                      {event.dateDisplay}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. Visitor Information */}
      <section className={`${styles.visit} py-16 sm:py-24`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-6 rounded-2xl border border-white/80 bg-surface/90 p-6 shadow-lg shadow-primary/10 backdrop-blur-sm sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-civic">
                <Info className="h-4 w-4" />
                Visitor Orientation &amp; Data Integrity
              </div>
              <h2 className="mt-2 font-editorial text-2xl font-semibold text-primary sm:text-3xl">
                Planning a visit or spot an outdated detail?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Use our interactive OpenStreetMap directory for municipal orientation,
                or submit verified updates, barangay notes, and business listings
                through our community correction form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/maps"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:bg-primary-hover active:scale-[0.98]"
              >
                Open Interactive Map
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-surface px-5 text-sm font-medium text-primary transition-all duration-200 hover:bg-surface-subtle active:scale-[0.98]"
              >
                Submit Correction
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
