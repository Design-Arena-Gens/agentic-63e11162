import { services } from "@/lib/data";

export function ServicesRibbon() {
  return (
    <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-black via-surface to-black p-10">
      <div className="grid gap-8 md:grid-cols-3">
        {services.map((service) => (
          <div key={service.title} className="space-y-3">
            <span className="font-code text-[0.65rem] uppercase tracking-[0.4em] text-accentGlow">
              {service.title}
            </span>
            <p className="text-sm text-textSecondary">{service.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
