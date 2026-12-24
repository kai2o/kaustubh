import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Section({
  className,
  padding = "lg",
  children,
  ...props
}: SectionProps) {
  const paddingClasses = {
    none: "py-0",
    sm: "py-12",
    md: "py-20",
    lg: "py-24",
  };

  return (
    <section
      className={cn("relative", paddingClasses[padding], className)}
      {...props}
    >
      {children}
    </section>
  );
}
