"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Menu, X, MapPin, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const toggle = React.useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false);
        }
      }}
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-border-strong bg-surface/95 shadow-sm backdrop-blur-md"
          : "border-border bg-surface-subtle/95 backdrop-blur-sm"
      )}
    >
      <div className="border-b border-border bg-primary px-4 py-1.5 text-xs text-on-media-muted [--focus-color:var(--on-media)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-on-media-accent" />
            <span className="truncate">
              Quezon, Bukidnon, Philippines<span className="hidden sm:inline"> · Independent Community &amp; Tourism Platform</span>
            </span>
          </span>
          <Link
            href="/admin"
            className="hidden shrink-0 items-center gap-1 text-on-media-muted/85 transition-colors hover:text-primary-foreground sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>CMS Portal</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          aria-label={siteConfig.name}
          className="relative block aspect-[15/7] w-28 shrink-0 rounded-sm sm:w-[7.5rem]"
        >
          <span className="absolute inset-0 overflow-hidden">
            {/* Crop the padding around the supplied artwork. */}
            <Image
              src="/images/discover-quezon-wordmark.png"
              alt=""
              width={1344}
              height={756}
              sizes="(min-width: 640px) 183px, 171px"
              loading="eager"
              className="absolute top-1/2 left-1/2 h-auto w-[152%] max-w-none -translate-x-1/2 -translate-y-1/2 [filter:url(#discover-quezon-ink)]"
            />
          </span>
        </Link>
        <svg aria-hidden="true" className="absolute size-0">
          <filter id="discover-quezon-ink" colorInterpolationFilters="sRGB">
            {/* Keep the dark green lettering and let the pale background fade to transparent. */}
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 .079  0 0 0 0 .2  0 0 0 0 .141  0 -1.36 0 0 1.28"
            />
          </filter>
        </svg>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-surface-hover hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            ref={toggle}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-hover active:scale-[0.97]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            key="mobile-nav"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-t border-border bg-surface p-4 shadow-lg lg:hidden"
          >
            <div className="grid grid-cols-1 gap-1">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-surface-subtle"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm font-medium text-primary hover:bg-surface-subtle"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>CMS Portal (/admin)</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
