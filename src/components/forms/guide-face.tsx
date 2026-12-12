"use client";

import { useEffect, useState } from "react";
import { usePageVisible } from "@/lib/use-page-visible";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function GuideFace({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 64 64"
      fill="none"
    >
      <circle cx="32" cy="32" r="32" fill="var(--primary)" />
      <path d="M32 19Q32 5 47 6Q46 18 32 19Z" fill="#B9DA97" />
      <path d="M32 19Q30 8 19 10Q20 20 32 19Z" fill="var(--on-media-accent)" />
      <path
        d="M32 17C18 17 9 25 9 36Q9 44 16 49L13 56L25 53C42 56 55 48 55 36C55 25 46 17 32 17Z"
        fill="var(--background)"
      />
      <g stroke="var(--primary)" strokeWidth="3" strokeLinecap="round">
        <path d="M19 34Q22 28 25 34M39 34Q42 28 45 34" />
        <path d="M27 39Q32 46 37 39" />
      </g>
      <g fill="#F2AC71">
        <ellipse cx="19" cy="40" rx="4" ry="2.5" />
        <ellipse cx="45" cy="40" rx="4" ry="2.5" />
      </g>
    </svg>
  );
}

const greetings = [
  "Maayong adlaw! Asa ta molaag?",
  "Nangita ka og busay?",
  "Asa nga barangay ka moadto?",
  "Gusto ka makaila sa kultura sa Quezon?",
];

export function GuideGreeting() {
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const message = greetings[index];

  useEffect(() => {
    if (!visible || reduced) return;
    const desktop = window.matchMedia("(min-width: 640px)");
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (!desktop.matches) return;
      if (length === message.length && !deleting) {
        timer = window.setTimeout(() => setDeleting(true), 2400);
      } else if (deleting && length === 0) {
        timer = window.setTimeout(() => {
          setIndex((index + 1) % greetings.length);
          setDeleting(false);
        }, 250);
      } else {
        timer = window.setTimeout(
          () => setLength(length + (deleting ? -1 : 1)),
          deleting ? 22 : 45,
        );
      }
    }
    schedule();
    desktop.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      desktop.removeEventListener("change", schedule);
    };
  }, [visible, reduced, message, length, deleting, index]);

  return (
    <span
      lang="ceb"
      aria-hidden="true"
      className="hidden items-center gap-2 rounded-2xl rounded-br-sm border border-border bg-surface px-4 py-3 text-sm font-semibold text-primary shadow-lg sm:flex"
    >
      <span className="size-2 rounded-full bg-success" />
      <span>
        {reduced ? greetings[0] : message.slice(0, length)}
        {!reduced && (
          <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-secondary" />
        )}
      </span>
    </span>
  );
}

function GuideEmblem() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-80">
      <svg viewBox="0 0 320 122" fill="none" className="w-full">
        <circle cx="160" cy="62" r="57" fill="var(--surface-subtle)" />
        <circle
          cx="160"
          cy="62"
          r="51"
          stroke="var(--on-media-accent)"
          strokeDasharray="2 5"
        />
        <path
          fill="var(--secondary-surface)"
          d="M4 91 46 61 65 72 94 46 154 91 210 60 226 68 254 44 316 91Z"
        />
        <path
          fill="var(--secondary)"
          opacity=".18"
          d="M4 91Q47 54 103 78T201 78T316 91Z"
        />
        <path
          stroke="var(--secondary)"
          opacity=".6"
          d="M4 91Q61 69 116 88M203 87Q269 59 316 91M55 97H265M109 103H211"
        />
        <path
          stroke="var(--secondary)"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M65 37q5 0 8 4 2-5 8-6M81 24q4 0 6 3 2-4 6-4"
        />
        <path
          fill="var(--accent-celebration)"
          d="M229 19q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M98 73q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"
        />
      </svg>
      <GuideFace className="absolute top-1/2 left-1/2 w-1/4 -translate-1/2 rounded-full shadow-lg ring-4 ring-surface" />
    </div>
  );
}

export function WelcomeQuestion({ question }: { question: string }) {
  const reduced = useReducedMotion();
  const visible = usePageVisible();
  const [ready, setReady] = useState(false);
  const complete = reduced || ready;

  useEffect(() => {
    if (!visible || complete) return;
    const timer = window.setTimeout(() => setReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, [visible, complete]);

  return (
    <div className="flex min-h-full flex-col gap-5">
      <div className="my-auto space-y-6">
        <GuideEmblem />
        <div className="mx-auto max-w-lg">
          {!complete ? (
            <GuideTyping />
          ) : (
            <div className="flex items-end gap-2 motion-safe:animate-[content-rise_.3s_ease-out]">
              <GuideFace className="size-8 shrink-0" />
              <div
                lang="ceb"
                className="max-w-sm rounded-3xl rounded-bl-sm bg-secondary-surface px-5 py-4 text-primary"
              >
                <p className="font-editorial text-3xl font-semibold">
                  Maayong adlaw!
                </p>
                <p className="mt-1 text-[15px] leading-relaxed">{question}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className={`flex items-end justify-end gap-2 pr-16 ${complete ? "motion-safe:animate-[content-rise_.4s_ease-out_.35s_backwards]" : "invisible"}`}
      >
        <GuideFace className="size-7 shrink-0" />
        <p
          lang="ceb"
          className="max-w-56 rounded-2xl rounded-br-sm bg-surface-subtle px-3.5 py-2.5 text-sm font-medium text-primary"
        >
          Pislita ang menu para makita ang mga kapilian.
        </p>
        <svg
          aria-hidden="true"
          viewBox="0 0 32 40"
          className="w-8 shrink-0 translate-y-3 text-accent-celebration"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3Q23 7 16 36M9 26l7 10 10-8" />
        </svg>
      </div>
    </div>
  );
}

export function GuideTyping() {
  return (
    <div
      role="status"
      className="flex items-center gap-2 text-xs font-medium text-secondary"
    >
      <GuideFace className="size-8 shrink-0" />
      <span
        aria-hidden="true"
        className="flex gap-1 rounded-2xl rounded-bl-sm bg-secondary-surface px-3 py-3"
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-1.5 rounded-full bg-secondary motion-safe:animate-bounce"
            style={{ animationDelay: dot * 130 + "ms" }}
          />
        ))}
      </span>
      Local Assistant is typing…
    </div>
  );
}
