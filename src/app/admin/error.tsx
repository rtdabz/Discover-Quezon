"use client";

import { Button } from "@/components/ui/button";

export default function PortalError({ retry }: { retry: () => void }) {
  return (
    <main className="m-auto max-w-md space-y-4 p-6" role="alert">
      <h1 className="font-editorial text-3xl text-primary">
        Workspace unavailable
      </h1>
      <p>
        We couldn’t load the portal. Try again or contact your administrator if
        the problem continues.
      </p>
      <Button onClick={retry}>Try again</Button>
    </main>
  );
}
