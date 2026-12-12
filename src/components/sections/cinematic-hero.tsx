"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import { usePageVisible } from "@/lib/use-page-visible";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { destinationShowcaseMedia, showcasePhotoLicense } from "@/data/destination-showcase-media";

const photographer = destinationShowcaseMedia["overview-nature-and-culture-park"]?.photo;
const filmId = siteConfig.heroMedia.overviewVideoId;

type ParkPlayer = {
  mute(): void;
  playVideo(): void;
  pauseVideo(): void;
  destroy(): void;
};

type YouTubeApi = {
  ready(callback: () => void): void;
  Player: new (element: HTMLElement, options: {
    videoId: string;
    width: string;
    height: string;
    playerVars: Record<string, number | string>;
    events: {
      onReady(event: { target: ParkPlayer }): void;
      onStateChange(event: { data: number }): void;
      onError(): void;
      onAutoplayBlocked(): void;
    };
  }) => ParkPlayer;
};

function ParkFilm({ active, onStart, onFailure }: {
  active: boolean;
  onStart: () => void;
  onFailure: () => void;
}) {
  const [readyPlayer, setReadyPlayer] = useState<ParkPlayer | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (active) readyPlayer?.playVideo();
    else readyPlayer?.pauseVideo();
  }, [active, readyPlayer]);

  useEffect(() => {
    const api = (window as Window & { YT?: YouTubeApi }).YT;
    if (!loaded || !api) return;

    let disposed = false;
    let player: ParkPlayer | undefined;
    api.ready(() => {
      if (disposed || !container.current) return;
      // YouTube replaces its mount element, so keep React's container intact.
      const mount = container.current.appendChild(document.createElement("div"));
      player = new api.Player(mount, {
        videoId: filmId,
        width: "100%",
        height: "100%",
        playerVars: {
          origin: window.location.origin,
          playsinline: 1,
          controls: 0,
          disablekb: 1,
          start: 12,
          loop: 1,
          playlist: filmId,
        },
        events: {
          onReady({ target }) {
            target.mute();
            if (!disposed) setReadyPlayer(target);
          },
          onStateChange({ data }) {
            if (disposed) return;
            if (data === 1) {
              setPlaying(true);
              onStart();
            }
            if (data === 0 || data === 2) setPlaying(false);
          },
          onError: () => { if (!disposed) onFailure(); },
          onAutoplayBlocked: () => { if (!disposed) onFailure(); },
        },
      });
      container.current.querySelector("iframe")?.setAttribute("tabindex", "-1");
    });
    return () => {
      disposed = true;
      player?.destroy();
    };
  }, [loaded, onStart, onFailure]);

  return (
    <>
      <link rel="preconnect" href="https://www.youtube.com" />
      <Script
        src="https://www.youtube.com/iframe_api"
        onReady={() => setLoaded(true)}
        onError={onFailure}
      />
      <div
        aria-hidden="true"
        data-playing={playing}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [container-type:size] data-[playing=true]:opacity-100"
      >
        <div
          ref={container}
          className="absolute top-1/2 left-1/2 h-[max(100cqh,56.25cqw)] w-[max(100cqw,177.78cqh)] -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    </>
  );
}

export function CinematicHero({ hasVideo }: { hasVideo: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [status, setStatus] = useState<"loading" | "started" | "slow" | "failed">("loading");
  const onStart = useCallback(() => setStatus("started"), []);
  const onFailure = useCallback(() => setStatus("failed"), []);

  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(hero, { amount: 0.1 });
  const pageVisible = usePageVisible();
  const active = inView && pageVisible && !prefersReducedMotion;
  const tryVideo = !prefersReducedMotion && status !== "failed";
  const showPhoto = !tryVideo || status === "slow";
  const showVideo = hasVideo && tryVideo;

  // Let a slow connection recover without leaving the hero empty indefinitely.
  useEffect(() => {
    if (!active || status !== "loading") return;
    const timeout = window.setTimeout(() => setStatus("slow"), 8000);
    return () => window.clearTimeout(timeout);
  }, [active, status]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (!active) {
      element.pause();
      return;
    }
    void element.play().catch((error: DOMException) => {
      if (error.name !== "AbortError" && video.current === element) onFailure();
    });
  }, [active, showVideo, onFailure]);

  return (
    <section
      ref={hero}
      aria-label="Discover Quezon Hero"
      className="relative flex min-h-[80svh] w-full flex-col items-center justify-center overflow-hidden border-b border-border bg-primary sm:min-h-[84svh]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_65%_15%,#678669,#214c42_55%,#102d29)]">
        {showPhoto && (
          <Image
            src={siteConfig.heroMedia.posterSrc}
            alt={siteConfig.heroMedia.posterAlt}
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        )}
        {!hasVideo && tryVideo && (
          <ParkFilm active={active} onStart={onStart} onFailure={onFailure} />
        )}
        {showVideo && (
          <video
            ref={video}
            className="absolute inset-0 h-full w-full object-cover"
            src={siteConfig.heroMedia.videoSrc}
            muted
            loop
            playsInline
            preload="auto"
            onPlaying={onStart}
            style={{ opacity: status === "started" ? 1 : 0 }}
            aria-hidden="true"
            onError={onFailure}
          />
        )}

        {/* Forest-green & dark neutral gradient overlay for editorial contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-media-deep/45 via-media-deep/60 to-media-deep/85"
        />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-4 pt-16 pb-24 text-center sm:px-6 sm:pt-20 sm:pb-28 lg:px-8">
        <div className="flex w-full max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={prefersReducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-on-media"
          >
            <span className="h-px w-8 bg-on-media-accent" />
            Bukidnon, Philippines
            <span className="h-px w-8 bg-on-media-accent" />
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mt-6 max-w-3xl font-editorial text-[clamp(2.75rem,10vw,4rem)] font-semibold leading-[1.06] tracking-tight text-balance text-primary-foreground sm:text-6xl lg:text-7xl"
          >
            Discover Quezon
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { y: 18 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-on-media-muted/90 sm:text-lg"
          >
            Explore the river valleys, highland farms, and local traditions of
            Quezon’s 31 barangays.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            <Link
              href="/explore"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-on-media bg-surface px-6 text-sm font-medium text-primary shadow-sm transition-all duration-200 hover:bg-surface-subtle active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-media focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-auto"
            >
              Explore Destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 w-full items-center justify-center rounded-md border border-on-media/60 bg-media-scrim/65 px-6 text-sm font-medium text-on-media backdrop-blur-sm transition-all duration-200 hover:bg-media-scrim active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-media focus-visible:ring-offset-2 focus-visible:ring-offset-primary sm:w-auto"
            >
              About Quezon
            </Link>
          </motion.div>

          <p className="mx-auto mt-5 max-w-xl text-balance text-xs text-on-media-muted/90">
            Independent community platform · Not an official municipal government
            website.
          </p>
        </div>
      </div>

      {showPhoto && photographer && (
        <p className="absolute right-5 bottom-5 left-5 text-center text-[11px] text-on-media-muted sm:right-8 sm:left-auto">
          Overview Park · <a className="underline" href={photographer.sourceUrl}>{photographer.author}</a>
          {" · "}<a className="underline" href={showcasePhotoLicense}>CC BY-SA 4.0</a> · Cropped
        </p>
      )}

      {/* Subtle Scroll Indicator */}
      <a
        href="#municipal-intro"
        aria-label="Scroll to municipal overview"
        className="group absolute bottom-5 left-1/2 z-10 hidden lg:flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-widest text-on-media-muted/90 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-media rounded-sm px-2 py-1"
      >
        <span>Scroll</span>
        <motion.span
          animate={active ? { y: [0, 4, 0] } : { y: 0 }}
          transition={
            !active
              ? { duration: 0 }
              : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}
