import { editorialNotes } from "@/lib/data";

export function EditorialNotes() {
  return (
    <section className="rounded-3xl border border-white/10 bg-surface/80 p-10">
      <div className="grid gap-8 lg:grid-cols-[0.4fr_1fr]">
        <div className="space-y-3">
          <span className="font-code text-xs uppercase tracking-[0.35em] text-accentGlow">
            Field Log
          </span>
          <h2 className="font-display text-4xl uppercase tracking-[0.08em] text-textPrimary">
            Studio Presence
          </h2>
        </div>
        <div className="grid gap-6">
          {editorialNotes.map((note) => (
            <div
              key={note.meta}
              className="rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-accentGlow/20"
            >
              <span className="font-code text-[0.65rem] uppercase tracking-[0.35em] text-accentSecondary/80">
                {note.meta}
              </span>
              <p className="mt-3 text-sm text-textSecondary">{note.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
