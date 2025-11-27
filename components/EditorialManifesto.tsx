import { spotlightFeatures } from "@/lib/data";

export function EditorialManifesto() {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6 rounded-3xl border border-white/10 bg-surface/70 p-10">
        <span className="font-code text-xs uppercase tracking-[0.35em] text-accentGlow">
          Editorial Doctrine
        </span>
        <h2 className="font-display text-5xl uppercase tracking-[0.08em] text-textPrimary">
          Crafting Frames With Future Lore
        </h2>
        <div className="editorial-columns text-base text-textSecondary">
          I engineer cinematic language that feels tactile yet futuristic—luminous palettes, emotional
          beats, and intentional pacing drive every cut. With roots in documentary honesty and music
          video surrealism, each timeline becomes a stage for texture, rhythm, and narrative gravity.
          Collaboration is ritual; I embed with directors, producers, and sound designers to prototype
          new worlds, translating concept decks into visceral screen experiences.{" "}
          <strong className="text-accentSecondary">
            The goal is always resonance that outlives the runtime.
          </strong>
        </div>
      </div>
      <div className="space-y-5">
        {spotlightFeatures.map((feature) => (
          <article
            key={feature.title}
            className="space-y-3 rounded-3xl border border-white/10 bg-black/50 p-6 transition hover:border-accentGlow/30 hover:shadow-glow"
          >
            <span className="font-code text-[0.65rem] uppercase tracking-[0.4em] text-accentGlow">
              {feature.label}
            </span>
            <h3 className="font-display text-2xl uppercase tracking-[0.12em]">
              {feature.title}
            </h3>
            <p className="text-sm text-textSecondary">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
