import { Suspense } from "react";
import { requireCmsUser } from "@/lib/cms-user";
import { AdminShell } from "@/components/admin/admin-shell";

// Access can redirect before the protected shell renders.
export const instant = false;

async function ProtectedShell({ children }: { children: React.ReactNode }) {
  return <AdminShell user={await requireCmsUser()}>{children}</AdminShell>;
}

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <p role="status" className="m-auto p-8">
          Checking access…
        </p>
      }
    >
      <ProtectedShell>{children}</ProtectedShell>
    </Suspense>
  );
}
