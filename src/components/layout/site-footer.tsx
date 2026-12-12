import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-primary text-on-media-muted [--focus-color:var(--on-media)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-semibold text-primary-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-sm text-on-media-muted/80">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-on-media-muted/75">
              {siteConfig.disclaimer}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-on-media-accent">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-on-media-muted/85 hover:text-primary-foreground">
                  About Quezon
                </Link>
              </li>
              <li>
                <Link href="/explore" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Tourism Directory
                </Link>
              </li>
              <li>
                <Link href="/culture" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Culture &amp; Heritage
                </Link>
              </li>
              <li>
                <Link href="/discover-local" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Discover Local
                </Link>
              </li>
              <li>
                <Link href="/maps" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Interactive Maps
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-on-media-accent">
              Community &amp; Verification
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/community" className="text-on-media-muted/85 hover:text-primary-foreground">
                  31 Barangays &amp; Services
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Events &amp; Calendar
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-on-media-muted/85 hover:text-primary-foreground">
                  News &amp; Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Submit a Correction
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-on-media-muted/85 hover:text-primary-foreground">
                  Editorial CMS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-on-media/15 pt-6 text-xs text-on-media-muted/70 sm:flex-row sm:items-center">
          <p>
            Quezon, Bukidnon · {siteConfig.barangayCount} Barangays · Population:{" "}
            {siteConfig.psa2024Population.toLocaleString()} (PSA {siteConfig.psa2024ReferenceYear} Census)
          </p>
          <p>Independent Community Platform · Not an official LGU website</p>
        </div>
      </div>
    </footer>
  );
}
