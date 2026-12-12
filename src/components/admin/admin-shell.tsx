"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Settings,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/content";
import { Badge } from "@/components/ui/badge";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  adminOnly?: boolean;
}

const CMS_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Articles & Stories", href: "/admin/articles", icon: FileText },
  { label: "Tourism Destinations", href: "/admin/destinations", icon: Compass },
  { label: "Businesses", href: "/admin/businesses", icon: Building2 },
  { label: "Events", href: "/admin/events", icon: Calendar },
  { label: "Barangays", href: "/admin/barangays", icon: MapPin },
  { label: "Community Services", href: "/admin/services", icon: HeartHandshake },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Categories & Tags", href: "/admin/taxonomy", icon: FolderTree },
  { label: "Review Queue", href: "/admin/reviews", icon: CheckSquare },
  { label: "User Management", href: "/admin/users", icon: Users, adminOnly: true },
  { label: "Activity Logs", href: "/admin/logs", icon: Activity, adminOnly: true },
  { label: "Website Settings", href: "/admin/settings", icon: Settings, adminOnly: true },
];

export function AdminShell({
  user,
  children,
}: {
  user: { name?: string | null; email?: string | null; role: UserRole };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const visibleItems = CMS_NAV.filter(
    (item) => !item.adminOnly || user.role === "ADMINISTRATOR"
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Link href="/admin" className="font-editorial text-lg font-semibold text-primary">
            Discover Quezon
          </Link>
          <Badge variant="secondary" className="text-[10px]">
            CMS
          </Badge>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label="CMS Navigation">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-surface-subtle"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-4">
          <div className="mb-3">
            <p className="truncate text-sm font-medium text-foreground">
              {user.name ?? "CMS User"}
            </p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            <Badge
              variant={user.role === "ADMINISTRATOR" ? "default" : "heritage"}
              className="mt-1.5 text-[10px]"
            >
              {user.role}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-surface-subtle"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="inline-flex items-center justify-center rounded-md border border-border p-1.5 text-muted-foreground hover:bg-error-surface hover:text-error cursor-pointer"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border lg:hidden"
              aria-label="Toggle CMS menu"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <span className="text-sm font-semibold text-primary">
              Editorial &amp; Verification Workspace
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:inline">Role: {user.role}</span>
            <Link
              href="/"
              className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-surface-subtle"
            >
              View Live Site
            </Link>
          </div>
        </header>

        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.nav
              key="cms-mobile-nav"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-b border-border bg-surface p-3 lg:hidden"
            >
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium",
                        pathname === item.href
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-surface-subtle"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <main className="module-motion flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
