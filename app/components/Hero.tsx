"use client";

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { profile } from "../data";
import { GithubIcon, LinkedinIcon } from "./icons";
import NeuralArt from "./NeuralArt";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-white/5 px-3 py-1 text-sm text-zinc-300"
          >
            👋 Hello, I&apos;m
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl"
          >
            {profile.firstName}{" "}
            <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
              {profile.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-3 text-lg font-medium text-zinc-300"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-lg text-base leading-7 text-zinc-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition-transform hover:-translate-y-0.5"
            >
              Explore My Work →
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/5"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <div className="flex gap-1">
              <a
                href={profile.socials.github}
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={profile.socials.linkedin}
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={profile.socials.email}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          {/* TODO: swap NeuralArt for a <Image src="/profile.jpg" .../> portrait once a photo is supplied. */}
          <NeuralArt />
        </motion.div>
      </div>
    </section>
  );
}
