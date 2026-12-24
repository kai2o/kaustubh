"use client";

import type { ElementType } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { SiFiverr, SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";

const contactItems: {
  icon: ElementType;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "kaustubh-borkar1",
    href: profile.links.linkedin,
    external: true,
  },
  {
    icon: SiGithub,
    label: "GitHub",
    value: "kai2o",
    href: profile.links.github,
    external: true,
  },
  {
    icon: SiFiverr,
    label: "Fiverr",
    value: "Hire me",
    href: profile.links.fiverr,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100svh-var(--navbar-height))] items-center py-20 sm:py-24"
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
              Get in touch
            </h2>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">
            Open to freelance work on Fiverr and direct inquiries.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {contactItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="min-w-0 rounded-xl border border-slate-200/60 dark:border-slate-700/60 bg-background p-5 hover:shadow-sm transition-all"
            >
              <div
                className="rounded-lg p-2.5 bg-accent/10 text-accent w-fit"
                aria-hidden="true"
              >
                <item.icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm font-medium text-foreground">
                {item.label}
              </p>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="mt-1 block text-[13px] leading-5 text-accent hover:underline transition-colors break-words"
              >
                {item.value}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
