"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Activity,
  Building2,
  Calendar,
  CheckSquare,
  Compass,
  ExternalLink,
  FileText,
  FolderTree,
  HeartHandshake,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Settings,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { sections, restricted, isSection, type Section } from "@/config/cms";
import type { UserRole } from "@/types/content";

const icons: Record<Section, LucideIcon> = {
  articles: FileText,
  destinations: Compass,
  businesses: Building2,
  events: Calendar,
  barangays: MapPin,
  services: HeartHandshake,
  media: Image,
  taxonomy: FolderTree,
  reviews: CheckSquare,
  inbox: Inbox,
  users: Users,
  logs: Activity,
  settings: Settings,
};

const groups: [string, Section[]][] = [
  [
    "Content",
    [
      "articles",
      "destinations",
      "businesses",
      "events",
      "barangays",
      "services",
    ],
  ],
  ["Editorial", ["reviews", "media", "taxonomy"]],
  ["Administration", restricted],
];

export function AdminShell({
  user,
  children,
}: {
  user: { name: string; email: string; role: UserRole };
  children: React.ReactNode;
}) {
  const path = usePathname();
  const current = path.split("/")[2];
  const drawer = useRef<HTMLDialogElement>(null);
  const admin = user.role === "ADMINISTRATOR";

  function item(key?: Section) {
    const href = key ? "/admin/" + key : "/admin";
    const Icon = key ? icons[key] : LayoutDashboard;
    return (
      <Link
        key={href}
        href={href}
        onClick={() => drawer.current?.close()}
        aria-current={path === href ? "page" : undefined}
        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-secondary aria-[current]:bg-surface aria-[current]:text-primary"
      >
        <Icon size={17} />
        {key ? sections[key] : "Dashboard"}
      </Link>
    );
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-primary text-primary-foreground [--focus-color:var(--surface)]">
      <div className="flex items-center gap-2 border-b border-white/15 px-5 py-5">
        <span className="font-editorial text-xl font-semibold">
          Discover Quezon
        </span>
        <span className="rounded bg-white/15 px-1.5 py-1 text-[10px] font-bold">
          CMS
        </span>
        <button
          aria-label="Close menu"
          className="ml-auto p-1 lg:hidden"
          onClick={() => drawer.current?.close()}
        >
          <X size={18} />
        </button>
      </div>
      <nav aria-label="CMS" className="flex-1 overflow-y-auto px-3 py-4">
        {item()}
        {groups.map(([label, keys]) =>
          keys === restricted && !admin ? null : (
            <div key={label}>
              <p className="mb-1 mt-5 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-on-media-accent">
                {label}
              </p>
              {keys.map(item)}
            </div>
          ),
        )}
      </nav>
      <div className="flex items-center gap-2 border-t border-white/15 p-4">
        <div className="min-w-0 flex-1 text-sm">
          <p className="truncate font-semibold" title={user.email}>
            {user.name}
          </p>
          <p className="text-xs text-on-media-accent">
            {admin ? "Administrator" : "Editor"}
          </p>
        </div>
        <button
          title="Sign out"
          aria-label="Sign out"
          className="cursor-pointer rounded-lg p-3 hover:bg-secondary"
          onClick={() => signOut({ redirectTo: "/admin/login" })}
        >
          <LogOut size={18} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 lg:block">
        {sidebar}
      </aside>
      <dialog
        ref={drawer}
        aria-label="Workspace navigation"
        className="m-0 h-dvh max-h-none w-72 backdrop:bg-black/50"
      >
        {sidebar}
      </dialog>
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-3 border-b border-border bg-surface px-4 sm:px-8">
          <button
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="p-2 lg:hidden"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu size={20} />
          </button>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            Workspace &nbsp; /
          </span>
          <span className="truncate text-sm font-semibold">
            {isSection(current) ? sections[current] : "Dashboard"}
          </span>
          <Link
            href="/"
            target="_blank"
            rel="noopener"
            className="ml-auto flex shrink-0 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-primary hover:bg-secondary-surface"
          >
            Public site <ExternalLink size={14} />
          </Link>
        </header>
        <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
