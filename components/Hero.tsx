"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import Link from "next/link";
import { CinematicOrb } from "./CinematicOrb";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/60 p-10 sm:p-14">
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_20%_20%,rgba(0,209,255,0.12),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_45%)]" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr_minmax(320px,0.9fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/40 px-5 py-2 text-xs font-code uppercase tracking-[0.45em] text-accentSecondary/80">
            <Clapperboard className="h-4 w-4 text-accentGlow" />
            Video Editor · Visual Storyteller
          </div>
          <div className="space-y-5">
            <h1 className="font-display text-6xl uppercase tracking-[0.08em] sm:text-7xl lg:text-8xl">
              JESHUA DAVID
            </h1>
            <p className="max-w-2xl text-lg text-textSecondary sm:text-xl">
              Editorial alchemist crafting cinematic experiences through rhythm, texture, and bold
              visual narratives. Partnering with directors, brands, and musicians to sculpt stories
              that linger beyond the final frame.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="#reels"
              className="inline-flex items-center gap-3 rounded-full border border-accentGlow/50 px-6 py-3 font-code text-xs uppercase tracking-[0.35em] text-accentSecondary transition hover:bg-accentGlow hover:text-background"
            >
              View Reels <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="text-sm text-textSecondary">
              Currently sculpting <span className="text-accentGlow">episodic futurescapes</span> and
              <span className="text-accentSecondary"> vibrant music films</span>.
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto w-full"
        >
          <CinematicOrb />
        </motion.div>
      </div>
    </section>
  );
}
