import Link from "next/link";

export function ContactFooter() {
  return (
    <footer className="rounded-3xl border border-white/10 bg-black/60 p-8 text-sm text-textSecondary">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-code text-xs uppercase tracking-[0.35em] text-accentGlow">
            Collaborate
          </span>
          <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.1em] text-textPrimary">
            Let&apos;s build the next visual mythology.
          </h2>
        </div>
        <div className="flex flex-col gap-3 text-right text-xs font-code uppercase tracking-[0.35em] text-accentSecondary">
          <Link href="mailto:edit@jeshuadavid.studio" className="hover:text-accentGlow">
            edit@jeshuadavid.studio
          </Link>
          <Link href="https://www.instagram.com" className="hover:text-accentGlow" target="_blank">
            Instagram
          </Link>
          <Link href="https://vimeo.com" className="hover:text-accentGlow" target="_blank">
            Vimeo
          </Link>
        </div>
      </div>
      <div className="mt-6 flex justify-between text-[0.65rem] font-code uppercase tracking-[0.35em]">
        <span>© {new Date().getFullYear()} Jeshua David Studio</span>
        <span>Cut With Precision · Delivered Worldwide</span>
      </div>
    </footer>
  );
}
