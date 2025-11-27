"use client";

import { motion } from "framer-motion";
import { reels } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export function ReelsShowcase() {
  return (
    <section id="reels" className="space-y-10">
      <div className="space-y-4">
        <span className="font-code text-xs uppercase tracking-[0.35em] text-accentGlow">
          Feature Reels
        </span>
        <h2 className="font-display text-5xl uppercase tracking-[0.08em]">
          Editorial <span className="text-accentGlow">Narratives</span>
        </h2>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        {reels.map((reel, index) => (
          <motion.article
            key={reel.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08, duration: 0.7, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-surface/70 p-6 transition duration-500 hover:border-accentGlow/40 hover:shadow-glow"
          >
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-40">
              <div className="h-full w-full bg-gradient-to-b from-accentGlow/15 via-transparent to-black" />
            </div>
            <div className="relative flex h-full flex-col gap-5">
              <div className="flex items-center justify-between font-code text-xs uppercase tracking-[0.35em] text-textSecondary">
                <span>{reel.client}</span>
                <span className="text-accentSecondary/70">{reel.year}</span>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-[0.12em] text-textPrimary">
                {reel.title}
              </h3>
              <p className="flex-1 text-sm text-textSecondary">{reel.description}</p>
              <div className="space-y-2 text-xs text-accentSecondary/70">
                {reel.disciplines.map((discipline) => (
                  <div key={discipline} className="inline-flex items-center gap-2 font-code">
                    <span className="h-[1px] w-5 bg-accentGlow" aria-hidden />
                    {discipline}
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="group mt-4 inline-flex items-center gap-3 text-left font-code text-xs uppercase tracking-[0.4em] text-accentSecondary transition group-hover:text-accentGlow"
              >
                Watch Sequence <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
