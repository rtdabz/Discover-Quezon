"use client";

import dynamic from "next/dynamic";

const QuezonMap = dynamic(
  () => import("./quezon-map").then((mod) => mod.QuezonMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[58svh] min-h-80 max-h-[42rem] w-full items-center justify-center bg-surface text-sm text-muted-foreground lg:h-[39rem]">
        Loading OpenStreetMap...
      </div>
    ),
  }
);

export function MapView() {
  return <QuezonMap />;
}
