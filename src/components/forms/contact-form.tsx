"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { destinationShowcaseMedia } from "@/data/destination-showcase-media";
import { useSearchParams } from "next/navigation";
import {
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Camera,
  BookOpen,
  Compass,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageCircle,
  PencilLine,
  RotateCcw,
  X,
  Store,
} from "lucide-react";
import { GuideFace, GuideTyping, WelcomeQuestion } from "./guide-face";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useGuideHistory } from "./guide-provider";
import { MAX_PHOTO_BYTES } from "@/config/contact";
import { answer, topics, type Reply, type Topic } from "@/lib/community-guide";

const discovery = [
  { label: "Where can I visit?", icon: Compass },
  { label: "Browse barangays", icon: MapPin },
];

const visitorSuggestions = [
  ...discovery,
  { label: "Local events", icon: CalendarDays },
  { label: "Shops & food", icon: Store },
  { label: "Local culture", icon: BookOpen },
  { label: "Open the map", icon: MapIcon },
];

const contactSuggestions = [
  ...discovery,
  { label: "Share an event", icon: CalendarDays },
  { label: "List my business", icon: Store },
  { label: "Share a story", icon: Camera },
  { label: "Suggest a correction", icon: PencilLine },
];

const fields = [
  {
    key: "subject",
    label: "Subject",
    prompt: "What’s the title or name of the listing?",
    min: 3,
    max: 180,
  },
  {
    key: "message",
    label: "Details",
    prompt:
      "What should we know? Include the barangay and relevant dates if you can.",
    min: 10,
    max: 5000,
  },
  {
    key: "sourceReference",
    label: "Source",
    prompt:
      "Do you have a link, source or observation date to help us check the details?",
    min: 0,
    max: 500,
  },
  {
    key: "name",
    label: "Name",
    prompt: "What name should we use when we reply?",
    min: 2,
    max: 120,
  },
  {
    key: "email",
    label: "Email",
    prompt: "What email address can the team use to follow up?",
    min: 3,
    max: 254,
  },
] as const;

const emptyDraft = {
  subject: "",
  message: "",
  sourceReference: "",
  name: "",
  email: "",
};
const action =
  "min-h-11 cursor-pointer rounded-full bg-primary px-5 text-sm font-semibold text-on-media hover:bg-primary-hover disabled:opacity-50";
const secondary =
  "min-h-11 cursor-pointer rounded-full border border-border-strong px-4 text-sm font-medium text-primary hover:bg-secondary-surface disabled:opacity-50";
const bubble =
  "w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-secondary-surface px-4 py-3 text-sm leading-relaxed text-primary";
const userBubble =
  "ml-auto w-fit max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-relaxed text-on-media";

function DestinationCards({
  places,
}: {
  places: NonNullable<Reply["destinations"]>;
}) {
  return (
    <ul
      className={
        places.length === 1
          ? "mt-3 max-w-md"
          : "mt-3 grid grid-cols-2 gap-2 @lg:grid-cols-3 @lg:gap-3"
      }
    >
      {places.map(({ slug, name, imageUrl }) => {
        const photo = destinationShowcaseMedia[slug]?.photo;
        return (
          <li key={slug}>
            <Link
              href={"/explore/" + slug}
              className="group relative isolate flex aspect-[5/4] min-h-28 items-end overflow-hidden rounded-xl bg-primary p-2.5 text-on-media focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary @lg:aspect-[16/9] @lg:p-4"
            >
              <Image
                fill
                src={photo?.src ?? imageUrl ?? "/images/hero-quezon.svg"}
                alt=""
                style={{ objectPosition: photo?.position }}
                className="-z-20 object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
              <span className="text-balance text-sm leading-tight font-semibold @lg:text-base">
                {name}
              </span>
              <ArrowUpRight
                aria-hidden
                className="ml-auto hidden size-4 shrink-0 @lg:block"
              />
            </Link>
            {photo?.licenseUrl && (
              <p className="mt-1 text-xs text-secondary">
                <a href={photo.sourceUrl} className="underline">
                  {photo.author}
                </a>
                {" · "}
                <a href={photo.licenseUrl} className="underline">
                  CC BY-SA 4.0
                </a>{" "}
                · Cropped
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ContactAssistant() {
  const type = useSearchParams().get("type");
  const initial = type && Object.hasOwn(topics, type) ? (type as Topic) : null;
  return <Conversation key={initial} initial={initial} />;
}

export function Conversation({
  initial,
  onClose,
}: {
  initial: Topic | null;
  onClose?: () => void;
}) {
  const [history, setHistory] = useGuideHistory();
  const reduced = useReducedMotion();
  const [typing, setTyping] = useState<(typeof history)[number] | null>(null);
  const [topic, setTopic] = useState(initial);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(emptyDraft);
  const [question, setQuestion] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const shortcuts = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const photoInput = useRef<HTMLInputElement>(null);
  const field = fields[step];
  const reviewing = topic && step > fields.length;
  const pending = typing && typing === history.at(-1) && !reduced;

  useEffect(() => {
    if (!pending) return;
    const delay = Math.min(1100, 400 + typing.reply.text.length * 3);
    const timer = window.setTimeout(() => setTyping(null), delay);
    return () => window.clearTimeout(timer);
  }, [pending, typing]);

  const welcome = !topic && !history.length && !sent;

  useEffect(() => {
    const panel = log.current;
    if (!panel) return;
    if (welcome || reviewing) {
      panel.scrollTop = 0;
      return;
    }
    const latest = panel.lastElementChild;
    const reply = history.at(-1)?.reply;
    if (
      !pending &&
      !topic &&
      (reply?.destinations || reply?.barangays) &&
      latest
    ) {
      panel.scrollTop +=
        latest.getBoundingClientRect().top -
        panel.getBoundingClientRect().top -
        16;
    } else {
      panel.scrollTop = panel.scrollHeight;
    }
  }, [history, topic, step, sent, error, welcome, reviewing, pending]);

  useEffect(() => {
    if (menuOpen) shortcuts.current?.querySelector("button")?.focus();
  }, [menuOpen]);

  function dismissMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  function resetDraft() {
    setTopic(null);
    setStep(0);
    setDraft(emptyDraft);
    setPhoto(null);
    setQuestion("");
    setError("");
    setSent(false);
  }

  function reset() {
    setMenuOpen(false);
    setTyping(null);
    setHistory([]);
    resetDraft();
  }

  function ask(text: string, fromMenu = false) {
    if (pending || !text.trim()) return;
    const reply = answer(text, history.at(-1)?.reply);
    setMenuOpen(false);
    if (!fromMenu) setQuestion("");
    setSent(false);
    if (reply.topic) {
      setTopic(reply.topic);
      return;
    }
    const turn = { question: text, reply };
    setTyping(reduced ? null : turn);
    setHistory((previous) => [...previous.slice(-29), turn]);
  }

  function advance() {
    if (!topic) return ask(question.trim());
    if (field && draft[field.key].trim().length < field.min) {
      setError("Please enter at least " + field.min + " characters.");
      return;
    }
    setError("");
    setStep(step + 1);
  }

  async function send() {
    if (!topic || sending) return;
    setSending(true);
    setError("");
    const body = new FormData();
    body.set("submissionType", topics[topic]);
    for (const [key, value] of Object.entries(draft))
      body.set(key, value.trim());
    if (photo) body.set("photo", photo);
    try {
      const response = await fetch("/api/contact", { method: "POST", body });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.error || "Please check the details and try again.");
        return;
      }
      reset();
      setSent(true);
    } catch {
      setError(
        "We couldn’t confirm your submission. Check your connection and try again.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      aria-labelledby="assistant-title"
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          event.preventDefault();
          dismissMenu();
        }
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setMenuOpen(false);
      }}
      className={`@container flex flex-col overflow-hidden rounded-3xl bg-surface shadow-sm ${onClose ? "h-full" : "h-[clamp(36rem,79dvh,49rem)] border border-border"}`}
      onClick={(event) => {
        if (
          event.target instanceof Element &&
          event.target.closest("a[href^='/']")
        )
          onClose?.();
      }}
    >
      <header className="flex items-center gap-3 bg-primary px-4 py-3 text-on-media @lg:px-7">
        <GuideFace className="size-11 shrink-0 rounded-full ring-1 ring-white/25" />
        <div className="flex-1">
          <h1 id="assistant-title" className="font-semibold">
            Discover Quezon
          </h1>
          <p className="text-xs text-on-media-muted">Your Local Assistant</p>
        </div>
        <button
          type="button"
          disabled={sending}
          onClick={reset}
          aria-label="Start over"
          title="Start over"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          <RotateCcw size={18} />
        </button>
        {onClose && (
          <button
            aria-label="Close guide"
            onClick={onClose}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10"
          >
            <X size={21} />
          </button>
        )}
      </header>

      <div className="relative min-h-0 flex-1">
        <div
          inert={menuOpen}
          ref={log}
          role="log"
          aria-label="Conversation"
          className="absolute inset-0 space-y-4 overflow-y-auto overscroll-contain bg-linear-to-b from-background to-surface px-4 py-5 wrap-anywhere @lg:px-7"
        >
          {welcome && (
            <WelcomeQuestion
              question={
                onClose
                  ? "Unsay gusto nimong mahibal-an bahin sa Quezon, Bukidnon?"
                  : "Unsay gusto nimong ipangutana o ipaambit bahin sa Quezon?"
              }
            />
          )}
          {history.map(({ question, reply }, index) => (
            <div key={index} className="space-y-3">
              <p className={userBubble}>{question}</p>
              {pending && index === history.length - 1 ? (
                <GuideTyping />
              ) : (
                <div className="flex items-start gap-2 motion-safe:animate-[content-rise_.2s_ease-out]">
                  {!reply.destinations && !reply.barangays && (
                    <GuideFace className="size-8 shrink-0" />
                  )}
                  <div
                    className={
                      reply.destinations || reply.barangays
                        ? "rounded-2xl rounded-bl-sm bg-secondary-surface p-3 text-sm leading-relaxed text-primary @lg:p-4"
                        : bubble
                    }
                  >
                    <div lang={reply.lang} className="space-y-3">
                      {reply.text.split("\n\n").map((paragraph, i) => (
                        <p key={i}>
                          {paragraph.split("**").map((part, j) =>
                            j % 2 ? <strong key={j}>{part}</strong> : part,
                          )}
                        </p>
                      ))}
                    </div>
                    {reply.barangays && (
                      <ul
                        aria-label="Barangay profiles"
                        className="mt-3 grid grid-cols-2 gap-2 @lg:grid-cols-3 @3xl:grid-cols-4"
                      >
                        {reply.barangays.map(({ name, slug }) => (
                          <li key={slug}>
                            <Link
                              href={`/community#barangay-${slug}`}
                              prefetch={false}
                              className="flex h-full min-h-11 items-center justify-between gap-1 rounded-lg border border-border bg-surface px-2 py-2 text-sm font-medium hover:border-secondary focus-visible:outline-2 focus-visible:outline-primary @lg:px-3"
                            >
                              {name}
                              <ArrowUpRight
                                aria-hidden
                                className="size-4 shrink-0 text-secondary"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {reply.destinations && (
                      <DestinationCards places={reply.destinations} />
                    )}
                    {reply.href && (
                      <Link
                        lang={reply.lang}
                        className="mt-2 block font-semibold underline"
                        href={reply.href}
                      >
                        {reply.link}
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
          {sent && (
            <p className={bubble}>
              Thank you for sharing your update! It’s on its way to the Discover
              Quezon team for review. They can follow up by email.
            </p>
          )}
          {topic && !reviewing && (
            <>
              <p className={userBubble}>{topics[topic]}</p>
              {fields.slice(0, step).map((item) => (
                <div key={item.key} className="space-y-3">
                  <p className={bubble}>{item.prompt}</p>
                  <p className={userBubble}>{draft[item.key] || "Skipped"}</p>
                </div>
              ))}
              <p className={bubble}>
                {field?.prompt ??
                  "Would you like to include a photo? Only share one you have permission to send."}
              </p>
            </>
          )}
          {reviewing && (
            <div className="mx-auto max-w-2xl">
              <h2 className="font-editorial text-2xl font-semibold text-primary">
                Review your update
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your details and any attached photo will be emailed to Discover
                Quezon for review and follow-up.
              </p>
              <dl className="mt-4 divide-y divide-border text-sm">
                <div className="py-2 font-semibold text-primary">
                  <dt className="sr-only">Type</dt>
                  <dd>{topics[topic]}</dd>
                </div>
                {fields.map((item) => (
                  <div key={item.key} className="py-2">
                    <dt className="font-semibold text-secondary">
                      {item.label}
                    </dt>
                    <dd className="whitespace-pre-wrap">
                      {draft[item.key] || "Skipped"}
                    </dd>
                  </div>
                ))}
                <div className="py-2">
                  <dt className="font-semibold text-secondary">Photo</dt>
                  <dd>{photo?.name || "None"}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {menuOpen && (
          <div
            className="absolute inset-0 flex flex-col justify-end bg-media-deep/15 backdrop-blur-[2px]"
            onClick={(event) => {
              if (event.target === event.currentTarget) dismissMenu();
            }}
          >
            <div
              id={menuId}
              ref={shortcuts}
              role="group"
              aria-label="Quick menu"
              className="overflow-y-auto overscroll-contain rounded-t-3xl border-t border-border bg-surface p-4 shadow-[0_-8px_32px_#102b2414] motion-safe:animate-[content-rise_.2s_ease-out] @lg:px-7"
            >
              <div className="mb-2 flex items-center justify-between text-primary">
                <h2 className="font-editorial text-2xl font-semibold">
                  {onClose ? "Explore Quezon" : "Community menu"}
                </h2>
                <button
                  type="button"
                  onClick={dismissMenu}
                  aria-label="Close menu"
                  className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-secondary-surface"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 @lg:grid-cols-3">
                {(onClose ? visitorSuggestions : contactSuggestions).map(
                  ({ label, icon: Icon }) => (
                    <button
                      type="button"
                      key={label}
                      onClick={() => {
                        dismissMenu();
                        ask(label, true);
                      }}
                      className="flex cursor-pointer flex-col items-start gap-2 rounded-2xl border border-border bg-background p-3 text-left text-sm font-semibold text-primary transition-colors hover:border-secondary hover:bg-secondary-surface"
                    >
                      <span className="flex w-full items-center justify-between">
                        <Icon size={20} className="text-secondary" />
                        <ArrowUpRight size={15} className="text-secondary" />
                      </span>
                      {label}
                    </button>
                  ),
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setTopic("inquiry");
                }}
                className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-secondary-surface text-sm font-semibold text-primary hover:bg-surface-hover"
              >
                <MessageCircle size={17} /> Contact the team
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-border px-4 py-3 @lg:px-7 @lg:py-4">
        {error && (
          <p role="alert" className="mb-2 text-sm text-error">
            {error}
          </p>
        )}
        {topic && (
          <div className="mb-2 flex items-center justify-between gap-2 text-xs text-secondary">
            <button
              disabled={sending}
              onClick={() => {
                setError("");
                if (step) setStep(step - 1);
                else resetDraft();
              }}
              className="min-h-9 cursor-pointer underline"
            >
              {step ? "Back" : "Cancel"}
            </button>
            <span>
              {topics[topic]} · {step + 1} of {fields.length + 2}
            </span>
          </div>
        )}
        {reviewing ? (
          <div className="flex justify-end gap-2">
            <button
              className={secondary}
              disabled={sending}
              onClick={() => {
                setStep(0);
                setError("");
              }}
            >
              Edit details
            </button>
            <button className={action} disabled={sending} onClick={send}>
              {sending ? "Sending…" : "Confirm & send"}
            </button>
          </div>
        ) : topic && !field ? (
          <div className="flex flex-wrap items-center gap-3">
            <label className="min-w-0 flex-1 text-xs text-secondary">
              One JPG, PNG or WebP up to 4 MB
              <input
                ref={photoInput}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="mt-2 block w-full file:mr-2 file:cursor-pointer file:rounded-lg file:bg-secondary-surface file:p-2"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  if (
                    !file.size ||
                    file.size > MAX_PHOTO_BYTES ||
                    !["image/jpeg", "image/png", "image/webp"].includes(
                      file.type,
                    )
                  ) {
                    event.target.value = "";
                    setPhoto(null);
                    setError("Choose a JPG, PNG or WebP photo up to 4 MB.");
                    return;
                  }
                  setError("");
                  setPhoto(file);
                }}
              />
            </label>
            <button className={action} onClick={advance}>
              {photo ? "Review" : "Skip photo"}
            </button>
            {photo && (
              <button
                className="w-full cursor-pointer truncate text-left text-sm underline"
                onClick={() => {
                  if (photoInput.current) photoInput.current.value = "";
                  setPhoto(null);
                }}
              >
                Remove {photo.name}
              </button>
            )}
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              advance();
            }}
            className="flex items-end gap-2"
          >
            {topic && field.key === "message" ? (
              <textarea
                aria-label="Details"
                placeholder="Describe your update…"
                rows={3}
                required
                maxLength={field.max}
                value={draft.message}
                onChange={(event) =>
                  setDraft({ ...draft, message: event.target.value })
                }
                className="min-w-0 flex-1 rounded-xl border border-input p-3"
              />
            ) : (
              <input
                key={topic ? field.key : "question"}
                onFocus={() => setMenuOpen(false)}
                type={topic && field.key === "email" ? "email" : "text"}
                aria-label={topic ? field.label : "Ask the assistant"}
                placeholder={topic ? field.label : "Ask about Quezon…"}
                required={!topic || field.min > 0}
                maxLength={topic ? field.max : 500}
                value={topic ? draft[field.key] : question}
                onChange={(event) =>
                  topic
                    ? setDraft({ ...draft, [field.key]: event.target.value })
                    : setQuestion(event.target.value)
                }
                className="min-h-12 min-w-0 flex-1 rounded-full border border-input bg-background px-4"
              />
            )}
            {!topic && (
              <button
                ref={menuButton}
                type="button"
                aria-label="Quick menu"
                title="Quick menu"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? menuId : undefined}
                disabled={!!pending}
                onClick={() => setMenuOpen(!menuOpen)}
                className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-on-media-accent text-primary transition-colors hover:bg-surface-hover aria-expanded:bg-secondary-surface disabled:opacity-50"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            )}
            {topic && field.min === 0 && !draft.sourceReference ? (
              <button className={secondary}>Skip</button>
            ) : (
              <button
                disabled={!!pending}
                aria-label={topic ? "Continue" : "Ask"}
                className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-on-media disabled:opacity-50"
              >
                <ArrowUp size={21} />
              </button>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
