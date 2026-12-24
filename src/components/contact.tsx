"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { profile } from "@/data/profile";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: null,
    label: "LinkedIn",
    value: "kaustubh-borkar1",
    href: profile.links.linkedin,
  },
  {
    icon: null,
    label: "GitHub",
    value: "kai2o",
    href: profile.links.github,
  },
  {
    icon: null,
    label: "Fiverr",
    value: "Hire me",
    href: profile.links.fiverr,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-[72ch] px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-foreground"
          >
            Get in touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-slate-600 dark:text-slate-400"
          >
            Open to freelance work on Fiverr and direct inquiries.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactItems.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-slate-200/60 dark:border-slate-700/60 bg-background p-6 hover:shadow-sm transition-all"
            >
              {item.icon ? (
                <div className="rounded-lg p-2.5 bg-accent/5 text-accent" aria-hidden="true">
                  <item.icon className="h-5 w-5" />
                </div>
              ) : (
                <div className="rounded-lg p-2.5 bg-accent/5 text-accent flex items-center justify-center font-bold text-sm" aria-hidden="true">
                  {item.label.charAt(0)}
                </div>
              )}
              <p className="mt-4 text-sm font-medium text-foreground">
                {item.label}
              </p>
              <a
                href={item.href}
                target={item.label === "Fiverr" ? "_blank" : undefined}
                rel={item.label === "Fiverr" ? "noopener noreferrer" : undefined}
                className="mt-1 block text-sm text-accent hover:underline transition-colors"
              >
                {item.value}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
