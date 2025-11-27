import { cn } from "@/lib/utils";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  accent?: string;
  className?: string;
};

export function SectionTitle({ eyebrow, title, accent, className }: SectionTitleProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {eyebrow ? (
        <span className="font-code text-xs uppercase tracking-[0.35em] text-accentGlow">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-4xl uppercase tracking-[0.08em] text-textPrimary sm:text-5xl">
        {title}{" "}
        {accent ? (
          <span className="bg-gradient-to-r from-accentGlow via-accentSecondary to-accentGlow bg-clip-text text-transparent">
            {accent}
          </span>
        ) : null}
      </h2>
    </div>
  );
}
