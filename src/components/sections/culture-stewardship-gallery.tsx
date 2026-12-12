"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { motion, useInView } from "motion/react";
import { usePageVisible } from "@/lib/use-page-visible";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { VerificationBadge } from "@/components/cards/verification-badge";
import type { CultureGalleryEntry } from "@/data/culture-gallery";
import { galleryOffset } from "./culture-gallery-layout";
import styles from "./culture-stewardship-gallery.module.css";

const ROTATION_DELAY = 5_000;

export function CultureStewardshipGallery({ entries }: { entries: CultureGalleryEntry[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [viewing, setViewing] = useState(false);
  const panels = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const detailsId = useId();
  const [selection, setSelection] = useState({ index: 0, photo: 0 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const inView = useInView(viewport, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const count = entries.length;
  const { index, photo: photoIndex } = selection;
  const active = entries[index];
  const canRotate = count > 1;
  const pageVisible = usePageVisible();
  const autoplay = pageVisible && canRotate && inView && !viewing && !reducedMotion && !hovered && !focused && !touching;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => {
      const next = (selection.index + 1) % count;
      setSelection({ index: next, photo: 0 });
      setAnnouncement("");
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [autoplay, count, selection]);

  function selectStory(position: number, moveFocus = false) {
    const next = (position + count) % count;
    setSelection({ index: next, photo: 0 });
    if (moveFocus) panels.current[next]?.focus({ preventScroll: true });
    setAnnouncement(entries[next].title);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (!canRotate || event.pointerType !== "touch" || !event.isPrimary) return;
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
      selectStory(index + (dx < 0 ? 1 : -1));
    }
  }

  if (!active) return null;
  const selectedPhoto = active.photos[photoIndex];

  return (
    <div
      className="mt-6 sm:mt-8"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={viewport}
        role="group"
        aria-label="Choose a culture story"
        className={styles.viewport}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <div className={styles.track}>
          {entries.map((entry, position) => {
            const offset = galleryOffset(position, index, count);
            const depth = Math.min(Math.abs(offset), 3);
            const selected = offset === 0;
            const photo = selected ? selectedPhoto : entry.photos[0];

            return (
              <button
                key={entry.id}
                ref={(element) => { panels.current[position] = element; }}
                type="button"
                aria-label={selected ? `Enlarge photo: ${photo.caption}` : entry.title}
                aria-hidden={depth === 3}
                aria-controls={detailsId}
                tabIndex={selected ? 0 : -1}
                data-depth={depth}
                style={{ "--side": Math.sign(offset), zIndex: 4 - depth } as CSSProperties}
                className={`${styles.panel} focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-on-media`}
                onClick={() => {
                  if (!selected) return selectStory(position, true);
                  setViewing(true);
                  viewer.current?.showModal();
                }}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  selectStory(position + (event.key === "ArrowLeft" ? -1 : 1), true);
                }}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  draggable={false}
                  sizes={selected ? "(min-width: 1280px) 640px, (min-width: 800px) 52vw, 74vw" : "23vw"}
                  className="object-cover"
                  style={{ objectPosition: photo.position }}
                />
                {selected && (
                  <span className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-media-deep/70 text-on-media">
                    <Maximize2 className="size-4" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {canRotate && (
        <div className="relative flex items-center justify-center gap-1 sm:gap-4">
          <button type="button" className={styles.control} aria-label="Previous story" onClick={() => selectStory(index - 1)}>
            <ArrowLeft className="size-5" />
          </button>
          <div className="hidden sm:flex">
            {entries.map((entry, position) => (
              <button
                key={entry.id}
                type="button"
                aria-label={`Show ${entry.title}`}
                aria-current={position === index}
                onClick={() => selectStory(position)}
                className="group grid h-10 w-7 cursor-pointer place-items-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/30 transition-all group-hover:bg-primary group-aria-current:w-6 group-aria-current:bg-primary motion-reduce:transition-none" />
              </button>
            ))}
          </div>
          <span className="px-3 text-xs font-semibold tabular-nums text-primary sm:absolute sm:left-0 sm:px-0">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button type="button" className={styles.control} aria-label="Next story" onClick={() => selectStory(index + 1)}>
            <ArrowRight className="size-5" />
          </button>
        </div>
      )}

      <dialog
        ref={viewer}
        aria-label={selectedPhoto.caption}
        className="m-auto bg-transparent text-on-media backdrop:bg-media-deep/95"
        onClose={() => setViewing(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        {viewing && (
          <figure>
            <div className="relative h-[75dvh] w-[90vw]">
              <Image src={selectedPhoto.src} alt={selectedPhoto.caption} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm">{selectedPhoto.caption}</figcaption>
            <button
              type="button"
              className="absolute top-1 right-1 grid size-11 cursor-pointer place-items-center rounded-full bg-media-deep/80"
              aria-label="Close photo"
              onClick={() => viewer.current?.close()}
            >
              <X />
            </button>
          </figure>
        )}
      </dialog>
      <div id={detailsId} className="mt-5 flex flex-col gap-5 border-b border-border pb-6 sm:mt-6 lg:flex-row lg:justify-between">
        <motion.div
          key={active.id}
          initial={reducedMotion || !inView ? false : { opacity: 0.55, y: 7 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="text-xs font-semibold tracking-widest text-accent-heritage uppercase">{active.section}</p>
            <VerificationBadge status={active.verificationStatus} />
          </div>
          <h3 className="mt-2 max-w-3xl font-editorial text-2xl leading-tight font-semibold text-balance text-primary sm:text-3xl">
            {active.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {active.excerpt}
          </p>
        </motion.div>

        <Link
          href={active.href}
          aria-label={`Read more about ${active.title}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover motion-reduce:transition-none lg:self-center"
        >
          Read More <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-muted-foreground">
        <p>
          {selectedPhoto.caption}
          {selectedPhoto.credit && (
            <>
              {" · Photo by "}
              <a href={selectedPhoto.credit.sourceUrl} className="underline underline-offset-2">{selectedPhoto.credit.author}</a>
              {" · "}
              <a href={selectedPhoto.credit.license.href} className="underline underline-offset-2">{selectedPhoto.credit.license.label}</a>
              {" · Resized and cropped"}
            </>
          )}
        </p>
        {active.photos.length > 1 && (
          <div role="group" aria-label="Photos for the featured story" className="flex flex-wrap gap-1.5">
            {active.photos.map((photo, position) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`Show ${photo.caption}`}
                aria-pressed={position === photoIndex}
                className="min-h-9 min-w-9 rounded-md border border-input bg-surface text-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                onClick={() => setSelection({ index, photo: position })}
              >
                {position + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
    </div>
  );
}

