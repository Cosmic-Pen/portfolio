import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Network, Cpu, Brain } from "lucide-react";

export function AboutSnapshot() {
  const t = useTranslations("aboutSnapshot");

  const pillars = [
    { icon: Network, title: t("p1Title"), desc: t("p1Desc") },
    { icon: Cpu, title: t("p2Title"), desc: t("p2Desc") },
    { icon: Brain, title: t("p3Title"), desc: t("p3Desc") },
  ];

  return (
    <section className="border-b border-border/70 bg-bg-elevated/20">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border/80 bg-bg-elevated/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/30 hover:shadow-[0_18px_50px_rgba(0,0,0,0.2)]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-cyan/[0.035] blur-2xl transition-colors group-hover:bg-accent-cyan/10" />
              <div className="relative mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent-cyan/20 bg-bg-primary text-accent-cyan transition-colors group-hover:bg-accent-cyan/10">
                <Icon size={19} strokeWidth={1.8} />
              </div>
              <h3 className="relative font-display text-base font-semibold text-text-primary">
                {title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-text-muted">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
