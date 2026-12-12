import { destinationShowcaseMedia } from "@/data/destination-showcase-media";

export function DestinationCredit({ slug }: { slug: string }) {
  const photo = destinationShowcaseMedia[slug]?.photo;
  if (!photo) return null;

  return (
    <span className="relative z-10 text-[11px] leading-relaxed">
      <a href={photo.sourceUrl} className="underline underline-offset-2">{photo.author}</a>
      {photo.licenseUrl && (
        <> · <a href={photo.licenseUrl} className="underline underline-offset-2">CC BY-SA 4.0</a></>
      )}
      {" · Cropped"}
    </span>
  );
}
