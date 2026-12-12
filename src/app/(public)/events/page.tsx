import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { VerificationBadge } from "@/components/cards/verification-badge";
import { eventsData } from "@/data/editorial";
import { samplePhotos } from "@/data/sample-photos";
import { getCultureGalleryEntries } from "@/data/culture-gallery";
import type { EventRecord } from "@/types/content";

export const metadata: Metadata = {
  title: "Events & Calendar",
  description: "Community gatherings, agricultural fairs, and local announcements in Quezon, Bukidnon.",
};

function EventCard({ event }: { event: EventRecord }) {
  const photo = event.isDemonstration && samplePhotos[event.slug];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
      {photo && (
        <div className="relative aspect-[2.4]">
          <Image src={photo} alt="" fill sizes="(min-width: 1280px) 590px, (min-width: 768px) 48vw, 96vw" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-widest text-accent-celebration uppercase">{event.category}</span>
          <VerificationBadge status={event.verificationStatus} isDemonstration={event.isDemonstration} />
        </div>
        <h3 className="mt-4 font-editorial text-2xl leading-tight font-semibold text-primary sm:text-3xl">{event.title}</h3>
        <p className="mt-3 mb-6 text-sm leading-relaxed text-muted-foreground">{event.summary}</p>
        <div className="mt-auto space-y-3 border-t border-border pt-5 text-sm">
          <p className="flex items-start gap-2"><CalendarDays className="mt-0.5 size-4 shrink-0 text-accent-celebration" />{event.dateDisplay}</p>
          <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-accent-civic" />{event.location}</p>
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const events = eventsData.filter((event) => event.publicationStatus === "PUBLISHED");
  const upcoming = events.filter((event) => event.eventType === "UPCOMING");
  const past = events.filter((event) => event.eventType === "PAST");
  const photo = getCultureGalleryEntries().find((entry) => entry.slug === "respectful-stewardship-indigenous-heritage")?.photos[0];

  return (
    <div className="bg-background">
      <PageHeader eyebrow="Quezon, Bukidnon" title="Community" accent="Events" breadcrumbLabel="Events" photo={photo}
        description="Follow local celebrations, harvest fairs, and community gatherings. Organizers can share dates and venue details for review.">
        <Link href="/contact?type=event#submission" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-on-media-accent px-6 text-sm font-semibold text-media-deep hover:bg-on-media">
          Submit an event <ArrowUpRight className="size-4" />
        </Link>
      </PageHeader>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="font-editorial text-4xl font-semibold text-primary">Upcoming events</h2>
        {!upcoming.some((event) => !event.isDemonstration && event.verificationStatus === "VERIFIED") && (
          <p className="mt-3 text-muted-foreground">No upcoming dates have been confirmed.</p>
        )}
        {upcoming.some((event) => event.isDemonstration) && (
          <p className="mt-2 text-sm text-muted-foreground">Demonstration entries show sample schedules and illustrative photos.</p>
        )}
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {upcoming.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
      {past.length > 0 && (
        <section className="bg-secondary-surface">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-editorial text-4xl font-semibold text-primary">Event archive</h2>
            <div className="space-y-5">{past.map((event) => <EventCard key={event.id} event={event} />)}</div>
          </div>
        </section>
      )}
    </div>
  );
}
