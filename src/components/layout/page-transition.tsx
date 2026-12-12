"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <div key={pathname} className={pathname === "/" ? "flex-1" : "module-motion flex-1"}>
        {children}
      </div>
    </MotionConfig>
  );
}
