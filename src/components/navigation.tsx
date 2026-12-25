"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Moon, SunMedium } from "lucide-react";
import { SiFiverr } from "react-icons/si";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 dark:border-slate-700/60 bg-background/80 dark:bg-slate-950/80 backdrop-blur"
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <img src="/logo-48.png" alt="K" className="h-8 w-8 object-contain" />
          <span className="text-accent">K</span>austubh
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle className="h-9 w-9" />
          <Link
            href={profile.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200/60 px-4 text-sm font-medium text-slate-600 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground dark:border-slate-700/60 dark:text-slate-300"
          >
            <SiFiverr className="h-4 w-4" aria-hidden="true" />
            Fiverr
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle className="h-9 w-9" />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/60 dark:border-slate-700/60 bg-background text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Open menu"
          >
            {isOpen ? "×" : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden border-t border-slate-200/60 dark:border-slate-700/60 bg-background dark:bg-slate-950"
          role="menu"
        >
          <div className="px-4 py-4 space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent px-4 py-2 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {mounted && resolvedTheme === "dark" ? (
                <SunMedium className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              {mounted && resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
            </button>
            <Link
              href={profile.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <SiFiverr className="h-4 w-4" aria-hidden="true" />
              Fiverr
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
