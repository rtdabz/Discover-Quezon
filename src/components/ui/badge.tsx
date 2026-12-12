import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary-surface text-secondary",
        heritage: "border-transparent bg-heritage-surface text-accent-heritage",
        information: "border-information-border bg-information-surface text-information",
        outline: "border-border bg-surface text-foreground",
        verified: "border-success-border bg-success-surface text-success",
        unverified: "border-border bg-surface-subtle text-muted-foreground",
        needsReview: "border-warning-border bg-warning-surface text-warning",
        outdated: "border-error-border bg-error-surface text-error",
        muted: "border-border bg-surface-subtle text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
