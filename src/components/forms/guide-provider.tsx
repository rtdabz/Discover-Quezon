"use client";

import { createContext, Suspense, useContext, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { GuideFace, GuideGreeting } from "./guide-face";
import type { Reply } from "@/lib/community-guide";

const Conversation = dynamic(
  () => import("./contact-form").then((module) => module.Conversation),
  {
    loading: () => (
      <p role="status" className="p-6">
        Opening the guide…
      </p>
    ),
  },
);

type Turn = { question: string; reply: Reply };
const History = createContext<
  [Turn[], React.Dispatch<React.SetStateAction<Turn[]>>] | null
>(null);

export function useGuideHistory() {
  const history = useContext(History);
  if (!history) throw new Error("Missing GuideProvider");
  return history;
}

export function GuideProvider({ children }: { children: React.ReactNode }) {
  const history = useState<Turn[]>([]);
  return (
    <History value={history}>
      {children}
      <Suspense fallback={null}>
        <GuideLauncher />
      </Suspense>
    </History>
  );
}

function GuideLauncher() {
  return usePathname() === "/contact" ? null : <FloatingGuide />;
}

function FloatingGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-label="Ask Discover Quezon"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
          dialog.current?.showModal();
        }}
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex cursor-pointer items-center gap-3 rounded-full motion-safe:transition-transform motion-safe:hover:-translate-y-1 sm:right-6 sm:bottom-6 print:hidden"
      >
        {!open && <GuideGreeting />}
        <GuideFace className="size-14 rounded-full shadow-xl ring-2 ring-white/90 sm:size-16" />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Discover Quezon assistant"
        className="fixed inset-auto right-2 bottom-[max(.5rem,env(safe-area-inset-bottom))] m-0 h-[min(42rem,calc(100dvh-2rem))] max-h-none w-[min(26rem,calc(100vw-1rem))] max-w-none overflow-hidden rounded-3xl bg-surface shadow-2xl backdrop:bg-media-deep/30 sm:right-6 sm:bottom-4"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {loaded && (
          <Conversation
            initial={null}
            onClose={() => dialog.current?.close()}
          />
        )}
      </dialog>
    </>
  );
}
