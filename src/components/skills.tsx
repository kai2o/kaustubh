"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section id="skills" className="relative bg-slate-50 dark:bg-slate-950/50">
      <div className="mx-auto max-w-[72ch] px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-slate-600 dark:text-slate-400"
          >
            Grouped by domain — no percentages, no made-up numbers.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(profile.skills).map(([category, items]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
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
        </div>
      </div>
    </section>
  );
}
