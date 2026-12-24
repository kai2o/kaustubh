"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative flex min-h-[calc(100svh-var(--navbar-height))] items-center border-y border-slate-200/50 bg-slate-50/30 py-20 dark:border-slate-800/50 dark:bg-slate-950/20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="h-1 w-8 bg-accent rounded-full" />
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Skills
            </h2>
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Grouped by domain — no percentages, no made-up numbers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {Object.entries(profile.skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-xl border border-slate-200/60 dark:border-slate-700/60 bg-background p-6 hover:shadow-sm transition-all"
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground">
                {category}
              </h3>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
