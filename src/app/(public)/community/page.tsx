import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Bus, ChevronRight, GraduationCap, HeartPulse, Sprout } from "lucide-react";
import { BarangaySearch } from "@/components/sections/barangay-search";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { barangayCensusUrl, barangaysData } from "@/data/barangays";
import { communityServicesData } from "@/data/editorial";
import { cultureArchiveStories } from "@/data/culture-archive-stories";
import { destinationsData } from "@/data/destinations";
import styles from "./community.module.css";

export const metadata: Metadata = {
  title: "Community & 31 Barangays",
  description: "Find a barangay in Quezon, Bukidnon and check the status of local education, health, transport, and livelihood information.",
};

const serviceIcons = {
  Education: GraduationCap,
  Healthcare: HeartPulse,
  "Public Service": Bus,
  "Agriculture & Livelihood": Sprout,
};

const localStories: Record<string, string> = {
  Poblacion: "poblacion-from-above",
  "San Jose": "the-pulangi-watershed-in-quezon",
};

export default function CommunityPage() {
  const hall = cultureArchiveStories.find((story) => story.slug === "quezon-founding-in-the-public-record");
  const services = communityServicesData.filter((service) => service.publicationStatus === "PUBLISHED");
  const barangays = barangaysData
    .filter((place) => place.publicationStatus === "PUBLISHED")
    .sort((a, b) => a.name.localeCompare(b.name, "en"))
    .map(({ name, slug, classification, summary, verificationStatus, population2024, sourceReference }) => {
      const story = cultureArchiveStories.find((item) =>
        item.slug === localStories[name] && item.publicationStatus === "PUBLISHED",
      );
      const destination = destinationsData.find((item) =>
        item.barangayName === name && item.publicationStatus === "PUBLISHED",
      );
      return {
        name, slug, classification, summary, verificationStatus, population2024, sourceReference,
        story: story && {
          title: story.title, slug: story.slug, imageUrl: story.imageUrl, credit: story.imageCredit,
        },
        destination: destination && {
          name: destination.name, slug: destination.slug, isResearchCandidate: destination.isResearchCandidate,
        },
      };
    });

  return (
    <div className="bg-background">
      <header className={styles.hero}>
        <div className={styles.intro}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page">Community</span>
          </nav>
          <div className="py-12 sm:py-16 lg:py-20">
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-on-media-accent uppercase">
              <span className="h-px w-10 bg-current" /> Quezon, Bukidnon
            </p>
            <h1 className="mt-5 font-editorial text-[clamp(3.2rem,6vw,6rem)] leading-[1.04] font-semibold tracking-tight">
              Our <em className="block text-on-media-accent">Community</em>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-pretty text-on-media-muted lg:text-lg">
              Explore Quezon’s {barangays.length} barangays, read stories from the community, and check which local services are under review.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-semibold">
              <Link href="#barangays" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-on-media-accent px-5 text-media-deep hover:bg-on-media">
                Find a barangay <ArrowDown className="size-4" />
              </Link>
              <Link href="#services" className="underline underline-offset-4">Essential services</Link>
            </div>
          </div>
        </div>
        {hall?.imageUrl && hall.imageCredit && (
          <figure className={styles.photo}>
            <Image src={hall.imageUrl} alt={hall.imageCredit.caption} preload fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent px-6 pt-16 pb-5 text-xs leading-relaxed sm:px-10">
              <span className="block font-editorial text-xl font-semibold">Quezon Municipal Hall, 2020</span>
              <a className="underline" href={hall.imageCredit.sourceUrl}>{hall.imageCredit.author}</a>
              {" · "}<a className="underline" href={hall.imageCredit.license.href}>{hall.imageCredit.license.label}</a> · Cropped
            </figcaption>
          </figure>
        )}
      </header>

      <section id="barangays" className={styles.section}>
        <p className={styles.label}>Philippine Statistics Authority roster</p>
        <h2>Barangay directory</h2>
        <BarangaySearch barangays={barangays} censusUrl={barangayCensusUrl} />
      </section>

      <div className={styles.services}>
        <section id="services" className={styles.section}>
          <p className={styles.label}>Services &amp; livelihood</p>
          <h2>Essential community services</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            We’re checking contact details and schedules with local institutions. Use confirmed local channels for urgent help.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = serviceIcons[service.category];
              return (
                <article key={service.id} className="rounded-2xl border border-primary/10 bg-surface/90 p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid size-12 place-items-center rounded-full bg-secondary-surface text-primary"><Icon /></span>
                    <VerificationBadge status={service.verificationStatus} />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl leading-tight font-semibold text-primary">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  {service.contactInfo && <p className="mt-3 text-sm">{service.contactInfo}</p>}
                  {service.operatingHours && <p className="mt-2 text-sm">{service.operatingHours}</p>}
                </article>
              );
            })}
          </div>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Share a service update <ArrowUpRight className="size-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
