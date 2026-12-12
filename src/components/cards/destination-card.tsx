import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import type { DestinationRecord } from "@/types/content";
import { DestinationCredit } from "./destination-credit";

export function DestinationCard({ destination }: { destination: DestinationRecord }) {
  const photo = destinationShowcaseMedia[destination.slug]?.photo;
  const src = photo?.src ?? destination.imageUrl;

  return (
    <article className="group relative flex flex-col rounded-2xl bg-surface shadow-sm ring-1 ring-border transition-shadow hover:shadow-lg">
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-media-deep">
        {src && (
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            style={{ objectPosition: photo?.position }}
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-media-deep via-media-deep/50 via-30% to-transparent to-75%" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-on-media">
          <p className="text-xs font-semibold tracking-widest text-on-media-accent uppercase">{destination.category}</p>
          <h3 className="mt-2 font-editorial text-3xl leading-tight font-semibold text-balance">
            {destination.name}
          </h3>
        </div>
      </div>
      <Link
        href={`/explore/${destination.slug}`}
        aria-label={`View ${destination.name}`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-surface text-primary transition-colors group-hover:bg-on-media-accent">
          <ArrowUpRight className="size-5" />
        </span>
      </Link>
      <div className="px-5 py-4 text-muted-foreground">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-primary">
          <MapPin className="size-4" />
          {destination.barangayName ? `Brgy. ${destination.barangayName}` : "Quezon, Bukidnon"}
        </p>
        <DestinationCredit slug={destination.slug} />
      </div>
    </article>
  );
}
