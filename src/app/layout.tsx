import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.municipality}, ${siteConfig.province}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Discover Quezon is an independent community and tourism information platform showcasing the destinations, culture, 31 barangays, local businesses, and stories of Quezon, Bukidnon, Philippines.",
  keywords: [
    "Quezon Bukidnon",
    "Discover Quezon",
    "Bukidnon tourism",
    "Mindanao travel",
    "Quezon barangays",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
