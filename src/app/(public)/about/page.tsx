import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronRight, MapPin } from "lucide-react";
import { BarangayDirectory } from "@/components/sections/barangay-directory";
import { siteConfig } from "@/config/site";
import { barangayDirectory } from "@/data/barangays";
import { cultureArchiveStories } from "@/data/culture-archive-stories";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Quezon, Bukidnon",
  description:
    "Explore Quezon’s founding, the Pulangi River valley, local livelihoods, 2024 census figures, and all 31 barangays in southern Bukidnon.",
};

function ArchivePhoto({ slug }: { slug: string }) {
  const story = cultureArchiveStories.find((entry) => entry.slug === slug);
  if (!story?.imageUrl || !story.imageCredit) return null;
  const { caption, position, author, sourceUrl, license } = story.imageCredit;

  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-secondary-surface">
        <Image
          src={story.imageUrl}
          alt={caption}
          fill
          sizes="(min-width: 1280px) 576px, (min-width: 768px) 46vw, 94vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {caption} · <a className="underline" href={sourceUrl}>{author}</a>
        {" · "}<a className="underline" href={license.href}>{license.label}</a> · Cropped
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  const mountain = destinationShowcaseMedia["mt-cuala-de-juan"]?.photo;

  return (
    <div className="bg-background">
      <header className="relative isolate overflow-hidden bg-media-deep text-on-media">
        {mountain && (
          <Image src={mountain.src} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[55%_40%]" />
        )}
        <div className={styles.shade} />
        <div className="mx-auto max-w-7xl px-5 pt-7 pb-6 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page">About</span>
          </nav>
          <div className="py-14 sm:py-20 lg:py-24">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Municipal profile
            </p>
            <h1 className="mt-5 font-editorial text-[clamp(3.4rem,7.5vw,7rem)] leading-[1.04] font-semibold tracking-tight text-balance">
              Quezon, <em className="text-on-media-accent">Bukidnon</em>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
              In southern Bukidnon, the Sayre Highway connects Quezon’s highland farms,
              riverside communities, and busy town center.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/30 pt-5">
            <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold sm:gap-9">
              <a className={styles.jump} href="#history">History <ArrowDown /></a>
              <a className={styles.jump} href="#geography">Geography <ArrowDown /></a>
              <a className={styles.jump} href="#barangays">Barangays <ArrowDown /></a>
            </nav>
            {mountain && (
              <p className="text-xs text-on-media-muted">
                Mt. Cuala de Juan · <a href={mountain.sourceUrl} className="underline">{mountain.author}</a> · Cropped
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="bg-primary text-on-media">
        <dl className={styles.facts}>
          <div><dt>Population · PSA {siteConfig.psa2024ReferenceYear}</dt><dd>{siteConfig.psa2024Population.toLocaleString("en-PH")}</dd></div>
          <div><dt>Barangays</dt><dd>{barangayDirectory.length}</dd></div>
          <div><dt>Established</dt><dd>1966</dd></div>
          <div><dt>Region X</dt><dd>Northern Mindanao</dd></div>
        </dl>
      </div>

      <section id="history" className={styles.chapter}>
        <ArchivePhoto slug="quezon-founding-in-the-public-record" />
        <div>
          <p className={styles.eyebrow}>Municipal history</p>
          <h2>How Quezon became a municipality</h2>
          <p>
            On June 18, 1966, Republic Act No. 4802 brought together communities
            from Maramag and Dangcagan to form Quezon. The law named Barrio Kiokong
            as the seat of government.
          </p>
          <p>
            Several names in the founding law are still familiar today. Kiburiao,
            San Jose, Paitan, and Lumintao appear in both the 1966 record and
            today’s barangay directory.
          </p>
          <div className={styles.links}>
            <Link href="/stories/quezon-founding-in-the-public-record">Read the history <ArrowRight /></Link>
            <a href="https://www.lawphil.net/statutes/repacts/ra1966/ra_4802_1966.html">Republic Act No. 4802 <ArrowUpRight /></a>
          </div>
        </div>
      </section>

      <div className={styles.valley}>
        <section id="geography" className={styles.chapter}>
          <div>
            <p className={styles.eyebrow}>Geography &amp; local economy</p>
            <h2>From upland farms to the Pulangi River</h2>
            <p>
              In San Jose, the Pulangi flows between steep, wooded slopes.
              Elsewhere in Quezon, limestone cliffs rise above the valley and
              farmland stretches across the uplands.
            </p>
            <p>
              Farming and retail trade support local livelihoods. Visitors also
              come to explore the river valley and the climbing routes at Kiokong.
            </p>
            <div className={styles.links}>
              <Link href="/maps"><MapPin /> Explore the map</Link>
              <Link href="/stories/the-pulangi-watershed-in-quezon">Read about the watershed <ArrowRight /></Link>
            </div>
          </div>
          <ArchivePhoto slug="the-pulangi-watershed-in-quezon" />
        </section>
      </div>

      <section id="barangays" className="scroll-mt-24 bg-primary text-on-media">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold tracking-widest text-on-media-accent uppercase">Philippine Statistics Authority</p>
          <h2 className="mt-3 mb-7 font-editorial text-4xl font-semibold sm:text-5xl">
            Quezon’s {barangayDirectory.length} barangays
          </h2>
          <BarangayDirectory barangays={barangayDirectory} expanded />
        </div>
      </section>

      <aside className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-10 sm:px-8">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Discover Quezon is an independent community guide. We welcome archival
          records, corrections, and local accounts from residents.
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          Share a local source <ArrowRight className="size-4" />
        </Link>
      </aside>
    </div>
  );
}
