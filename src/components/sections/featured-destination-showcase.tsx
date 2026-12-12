"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useInView, useIsPresent } from "motion/react";
import { usePageVisible } from "@/lib/use-page-visible";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { VerificationBadge } from "@/components/cards/verification-badge";
import type { DestinationShowcaseMedia } from "@/data/destination-showcase-media";
import type { DestinationRecord } from "@/types/content";

const AUTOPLAY_DELAY = 5_000;
const FADE_DURATION = 0.65;
const FALLBACK_IMAGE = "/images/community-highlands.svg";
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-media";

type Slide = Pick<
  DestinationRecord,
  "id" | "slug" | "name" | "category" | "summary" | "imageUrl" | "verificationStatus" | "isResearchCandidate"
> & DestinationShowcaseMedia;

function isIllustration(src: string | null) {
  return Boolean(src && /\.svg(?:[?#]|$)/i.test(src));
}

function ShowcaseVideo({ src, playing }: { src: string; playing: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (playing) void element?.play().catch(() => {});
    else element?.pause();
  }, [playing, src]);

  return (
    <video
      ref={video}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
    />
  );
}

function ShowcaseSlide({
  slide,
  position,
  reducedMotion,
  showVideo,
  playVideo,
}: {
  slide: Slide;
  position: string;
  reducedMotion: boolean;
  showVideo: boolean;
  playVideo: boolean;
}) {
  const present = useIsPresent();
  const [imageStatus, setImageStatus] = useState<"loading" | "ready" | "failed">("loading");
  const fallback = isIllustration(slide.imageUrl) ? slide.imageUrl : FALLBACK_IMAGE;
  const image = slide.photo?.src ?? slide.imageUrl;
  const showPhoto = image && image !== fallback && imageStatus !== "failed";

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={position}
      inert={!present}
      className={`flex min-h-[inherit] ${present ? "relative z-10" : "pointer-events-none absolute inset-0"}`}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : FADE_DURATION, ease: "easeInOut" }}
      // Keep the outgoing background opaque until the incoming one covers it.
      exit={{ opacity: 0, transition: { delay: FADE_DURATION, duration: 0.12 } }}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute inset-0 bg-primary bg-cover bg-center"
          style={{ backgroundImage: `url("${fallback}")` }}
          initial={reducedMotion ? false : { scale: 1.045 }}
          animate={{ scale: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.4, ease: "easeOut" }}
        >
          {showPhoto && (
            <Image
              src={image}
              alt=""
              fill
              sizes="100vw"
              style={{ objectPosition: slide.photo?.position }}
              className={`object-cover object-[60%_center] transition-opacity duration-300 sm:object-center motion-reduce:transition-none ${imageStatus === "ready" ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImageStatus("ready")}
              onError={() => setImageStatus("failed")}
            />
          )}
          {showVideo && slide.videoSrc && (
            <ShowcaseVideo src={slide.videoSrc} playing={present && playVideo} />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-media-deep via-media-scrim/78 via-55% to-media-scrim/5 lg:bg-linear-to-r lg:from-media-deep/95 lg:via-media-scrim/65 lg:via-45% lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-media-deep to-transparent" />
      </div>

      {(!showPhoto || slide.photo) && (
        <div className="pointer-events-none absolute inset-x-0 top-5 z-10 mx-auto flex max-w-7xl justify-end px-5 sm:px-8">
          <p className="rounded-sm bg-media-deep/85 px-2.5 py-1.5 text-[11px] leading-snug text-on-media-muted">
            {showPhoto && slide.photo ? (
              <>
                <a href={slide.photo.sourceUrl} className={`pointer-events-auto underline underline-offset-2 ${focusClass}`}>
                  {slide.videoSrc ? "Poster source" : "Photo source"} · {slide.photo.author}
                </a>
                {slide.photo.licenseUrl && (
                  <>
                    {" · "}
                    <a href={slide.photo.licenseUrl} className={`pointer-events-auto underline underline-offset-2 ${focusClass}`}>
                      CC BY-SA 4.0
                    </a>
                  </>
                )}
                {" · Cropped"}
              </>
            ) : "Landscape illustration"}
          </p>
        </div>
      )}

      <div className="relative mx-auto flex w-full max-w-7xl items-end px-5 pt-24 pb-20 sm:px-8 sm:pt-28 sm:pb-24">
        <motion.div
          className="max-w-3xl"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: reducedMotion ? 0 : 0.38, delay: reducedMotion ? 0 : 0.23, ease: "easeOut" }}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <p className="text-xs font-semibold tracking-[0.16em] text-on-media-accent uppercase">
              {slide.category}
            </p>
            <span className="inline-flex rounded-sm bg-surface-subtle">
              <VerificationBadge status={slide.verificationStatus} isResearchCandidate={slide.isResearchCandidate} />
            </span>
          </div>
          <h3 className="mt-4 font-editorial text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[0.98] font-semibold tracking-tight text-balance break-words text-primary-foreground">
            {slide.name}
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-media-muted sm:text-base lg:text-lg">
            {slide.summary}
          </p>
          <Link
            href={`/explore/${slide.slug}`}
            className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-surface-subtle px-5 text-sm font-semibold text-primary transition-colors hover:bg-surface motion-reduce:transition-none ${focusClass}`}
          >
            View Details <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function FeaturedDestinationShowcase({
  slides,
  labelledBy,
}: {
  slides: Slide[];
  labelledBy: string;
}) {
  const region = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const inView = useInView(region, { amount: 0.1 });
  const reducedMotion = useReducedMotion();
  const count = slides.length;
  const canNavigate = count > 1;
  const showVideo = inView && !reducedMotion;
  const pageVisible = usePageVisible();
  const playing = pageVisible && inView && !reducedMotion && !hovered && !focused && !touching;
  const active = slides[index];
  const upcoming = canNavigate ? slides[(index + 1) % count] : undefined;
  const upcomingImage = upcoming?.photo?.src ?? upcoming?.imageUrl;

  useEffect(() => {
    if (!playing || !canNavigate) return;
    const timer = window.setTimeout(() => {
      setIndex((index + 1) % count);
      setAnnouncement("");
    }, AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [playing, canNavigate, index, count]);

  useEffect(() => {
    if (!hovered) return;
    const clearHover = () => setHovered(false);
    window.addEventListener("scroll", clearHover, { once: true, passive: true });
    return () => window.removeEventListener("scroll", clearHover);
  }, [hovered]);

  useEffect(() => {
    if (!showVideo || !upcomingImage || isIllustration(upcomingImage)) return;
    const { props } = getImageProps({ src: upcomingImage, alt: "", fill: true, sizes: "100vw" });
    const nextImage = new window.Image();
    nextImage.fetchPriority = "low";
    nextImage.sizes = props.sizes ?? "100vw";
    if (props.srcSet) nextImage.srcset = props.srcSet;
    nextImage.src = props.src;
  }, [showVideo, upcomingImage]);

  function goTo(target: number) {
    if (!canNavigate) return;
    const next = (target + count) % count;
    if (next === index) return;
    setIndex(next);
    setAnnouncement(`${slides[next].name}, ${next + 1} of ${count}`);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (!canNavigate || event.pointerType !== "touch" || !event.isPrimary) return;
    touchStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setTouching(true);
  }

  function handlePointerEnd(event: PointerEvent<HTMLDivElement>) {
    const start = touchStart.current;
    if (!start || start.id !== event.pointerId) return;
    touchStart.current = null;
    setTouching(false);
    if (event.type === "pointercancel") return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      goTo(index + (dx < 0 ? 1 : -1));
    }
  }

  if (!active) return null;
  const slide = (
    <ShowcaseSlide
      key={active.id}
      slide={active}
      position={`${index + 1} of ${count}`}
      reducedMotion={reducedMotion}
      showVideo={showVideo}
      playVideo={playing}
    />
  );

  return (
    <div
      ref={region}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelledBy}
      className="relative isolate mt-8 min-h-[34rem] overflow-hidden bg-primary text-on-media-muted [touch-action:pan-y_pinch-zoom] sm:min-h-[36rem] lg:min-h-[40rem]"
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" && !hovered) setHovered(true);
      }}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onClickCapture={(event) => {
        if (suppressClick.current && event.detail > 0) {
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }
      }}
    >
      {reducedMotion ? slide : <AnimatePresence initial={false}>{slide}</AnimatePresence>}

      {canNavigate && (
        <div
          role="group"
          aria-label="Choose a destination"
          className="absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-7xl flex-wrap justify-center px-5 pb-5 sm:px-8 sm:pb-7"
          onKeyDown={(event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              goTo(index + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          {slides.map((candidate, position) => (
            <button
              key={candidate.id}
              type="button"
              aria-label={`Show ${candidate.name}`}
              aria-current={index === position ? "true" : undefined}
              className={`group grid size-6 place-items-center rounded-full ${focusClass}`}
              onClick={() => goTo(position)}
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-surface-subtle/55 group-hover:bg-surface-subtle group-aria-[current=true]:w-4 group-aria-[current=true]:bg-surface-subtle" />
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  );
}
