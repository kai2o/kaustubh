"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary";
  className?: string;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default:
        "border border-slate-200/60 dark:border-slate-700/60 text-slate-800 dark:text-slate-200 bg-slate-100/50 dark:bg-slate-900/50 hover:bg-accent/10 hover:border-accent/50 transition-colors",
      secondary:
        "border border-accent/30 text-accent bg-accent/10 hover:bg-accent/20 transition-colors",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
