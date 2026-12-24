"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Code2, Zap } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative pt-20 pb-32 sm:pt-32 sm:pb-40 overflow-hidden"
    >
      <div className="mx-auto max-w-[72ch] px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/60 dark:border-slate-700/60 px-3 py-1 text-xs font-medium text-accent bg-accent/10 dark:bg-accent/5"
        >
          <Zap className="h-3 w-3" /> Freelance Available
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-foreground text-balance"
        >
          Kaustubh
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="mt-4 text-xl text-slate-600 dark:text-slate-300 leading-relaxed sm:text-2xl"
        >
          Full-stack developer. I build clean, performant products with Laravel,
          React, Angular, .NET, TypeScript, and Python.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-accent-foreground shadow-lg shadow-accent/20 hover:shadow-accent/30 transition-all"
          >
            Hire me on Fiverr
            <span className="absolute -inset-0.5 rounded-lg bg-gradient-to-r from-accent to-cyan-500 opacity-0 group-hover:opacity-100 blur opacity-transition transition-opacity -z-10" />
          </Link>
          <Link
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200/60 dark:border-slate-700/60 px-6 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            View projects <Code2 className="h-4 w-4 ml-1" />
          </Link>
        </motion.div>
      </div>

      {/* Subtle accent glow behind hero, respecting reduced motion */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
    </section>
  );
}
