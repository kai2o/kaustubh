"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, GraduationCap, MapPin } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-[calc(100svh-var(--navbar-height))] items-center py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="h-1 w-8 bg-accent rounded-full" />
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                About me
              </h2>
            </div>
            <p className="max-w-2xl text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
              I’m a full-stack developer with 3 years of experience building
              production systems — from Laravel backends with Redis queues and
              Postgres advisory locks, to Angular frontends with Three.js
              canvases, to Python data pipelines.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <GraduationCap className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Education
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Masters Degree
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    borkarkaustubhnitin@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Location</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Navi Mumbai, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-xl border border-slate-200/60 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-900">
              <Image
                src="/photo.jpg"
                alt="Kaustubh Borkar"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 360px, 100vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
