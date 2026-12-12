import { GuideProvider } from "@/components/forms/guide-provider";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageTransition } from "@/components/layout/page-transition";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <GuideProvider>
        <main className="flex flex-1 flex-col">
          <PageTransition>{children}</PageTransition>
        </main>
      </GuideProvider>
      <SiteFooter />
    </div>
  );
}
