"use client";

import { Mail } from "lucide-react";
import { SiFiverr, SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-background/70 backdrop-blur-sm dark:border-slate-700/60">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm font-bold tracking-tight text-foreground">
            <img src="/logo-48.png" alt="K" className="h-5 w-5 rounded-md object-contain" />
            <span className="text-accent">K</span>austubh
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-slate-400 hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <SiGithub className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-slate-400 hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-slate-400 hover:text-accent transition-colors"
              aria-label="Fiverr"
            >
              <SiFiverr className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg p-2 text-slate-400 hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-500">
            Built with Next.js, TypeScript, Tailwind CSS, Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
