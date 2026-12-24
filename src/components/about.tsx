"use client";

import { motion } from "framer-motion";
import { Mail, GraduationCap, MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative">
      <div className="mx-auto max-w-[72ch] px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              About me
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I’m a full-stack developer with 3 years of experience building
              production systems — from Laravel backends with Redis queues and
              Postgres advisory locks, to Angular frontends with Three.js
              canvases, to Python data pipelines.
            </p>
            <div className="space-y-4">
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
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden lg:block"
          >
            <div className="aspect-video bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">
                Photo placeholder
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
