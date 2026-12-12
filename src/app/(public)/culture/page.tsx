import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { getCultureGalleryEntries, type CultureGalleryEntry } from "@/data/culture-gallery";
import styles from "./culture.module.css";

export const metadata: Metadata = {
  title: "Culture & Heritage",
  description:
    "Read about food, local history, and community life in Quezon, Bukidnon, and learn how residents can contribute to the cultural archive.",
};

function Credit({ story }: { story: CultureGalleryEntry }) {
  const { credit } = story.photos[0];
  if (!credit) return null;
  return (
    <span className="relative z-10 text-[11px] leading-relaxed">
      <a className="underline underline-offset-2" href={credit.sourceUrl}>{credit.author}</a>
      {" · "}<a className="underline underline-offset-2" href={credit.license.href}>{credit.license.label}</a>
      {" · Cropped"}
    </span>
  );
}

function Story({ story, featured = false }: { story: CultureGalleryEntry; featured?: boolean }) {
  const photo = story.photos[0];
  return (
    <article className={featured ? styles.feature : styles.entry}>
      <div className={styles.photo}>
        <Image
          src={photo.src}
          alt={photo.caption}
          fill
          sizes={featured ? "(min-width: 1280px) 590px, (min-width: 768px) 46vw, 94vw" : "(min-width: 640px) 145px, 100px"}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <div className={styles.copy}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          {featured && <VerificationBadge status={story.verificationStatus} />}
          {story.readTimeMinutes} min read
        </div>
        <h3>
          <Link href={story.href}>
            {story.title}
            <ArrowUpRight className="inline-block size-5 shrink-0" />
          </Link>
        </h3>
        {featured && <p className="mb-3 leading-relaxed text-muted-foreground">{story.excerpt}</p>}
        <Credit story={story} />
      </div>
    </article>
  );
}

export default function CulturePage() {
  const stories = getCultureGalleryEntries();
  const stewardship = stories.find((story) => story.slug === "respectful-stewardship-indigenous-heritage");
  const portrait = stewardship?.photos[0];
  const features = stories.filter((story) => story.section === "Culture" && story !== stewardship);
  const archive = stories.filter((story) => story.section === "Stories");

  return (
    <div className="bg-background">
      <header className={styles.hero}>
        <div className={styles.intro}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page">Culture</span>
          </nav>
          <div className="py-12 sm:py-16 lg:py-20">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Quezon, Bukidnon
            </p>
            <h1 className="mt-6 font-editorial text-[clamp(3.75rem,6.5vw,6.75rem)] leading-[0.98] font-semibold tracking-tight">
              Culture <em className="block text-on-media-accent">&amp; Heritage</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-pretty text-on-media-muted lg:text-lg">
              Explore Quezon through the food people make, the places they gather, and the stories they choose to share.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-semibold">
              <Link href="#stories" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-on-media-accent px-5 text-media-deep hover:bg-on-media">
                Read the stories <ArrowDown className="size-4" />
              </Link>
              <Link href="#stewardship" className="underline underline-offset-4">Community consent</Link>
            </div>
          </div>
        </div>
        {portrait && stewardship && (
          <figure className={styles.portrait}>
            <Image src={portrait.src} alt={portrait.caption} preload fill sizes="(min-width: 1024px) 53vw, 100vw" className="object-cover" style={{ objectPosition: portrait.position }} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-6 pt-20 pb-5 sm:px-10">
              <p className="font-editorial text-xl font-semibold">{portrait.caption}</p>
              <Credit story={stewardship} />
            </figcaption>
          </figure>
        )}
      </header>

      <section id="stories" className={styles.section}>
        <p className={styles.label}>Food &amp; history</p>
        <h2>Stories of Quezon</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {features.map((story) => <Story key={story.id} story={story} featured />)}
        </div>
      </section>

      <section id="stewardship" className={styles.policy}>
        <div className={styles.section}>
          <div>
            <p className={styles.label}>Indigenous cultural stewardship</p>
            <h2>Who decides what we share?</h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-on-media-muted sm:text-lg">
              Indigenous communities decide which traditions and oral histories they want to share.
              We ask permission, credit contributors, and keep sacred or restricted knowledge private.
            </p>
            {stewardship && (
              <Link className={styles.action} href={stewardship.href}>
                Read our stewardship policy <ArrowRight />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <p className={styles.label}>Community archive</p>
        <h2>Places &amp; local life</h2>
        <div className="mt-7 grid gap-x-12 lg:grid-cols-2">
          {archive.map((story) => <Story key={story.id} story={story} />)}
        </div>
      </section>

      <div className={styles.participate}>
        <div className={styles.section}>
          <section>
            <VerificationBadge status="NEEDS_REVIEW" />
            <h2>Festivals &amp; celebrations</h2>
            <p>We’re checking fiesta dates and anniversary schedules with local organizers. Look for confirmed dates before planning a visit.</p>
            <Link className={styles.action} href="/events">View event calendar <ArrowRight /></Link>
          </section>
          <section>
            <VerificationBadge status="NEEDS_REVIEW" />
            <h2>Traditions &amp; oral history</h2>
            <p>Have a story from your barangay? Tell us about a craft, tradition, or memory you have permission to share and how to credit its source.</p>
            <Link className={styles.action} href="/contact">Contribute a cultural record <ArrowRight /></Link>
          </section>
        </div>
      </div>
    </div>
  );
}

