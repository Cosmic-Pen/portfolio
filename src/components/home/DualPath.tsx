import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowUpRight, Cpu, Layers, Shield } from "lucide-react";

export function DualPath() {
  const t = useTranslations("dualPath");

  const cards = [
    {
      href: "/projects",
      icon: Shield,
      title: t("securityTitle"),
      desc: t("securityDesc"),
      cta: t("securityCta"),
      accent: "text-accent-green",
    },
    {
      href: "/projects/development",
      icon: Layers,
      title: t("devTitle"),
      desc: t("devDesc"),
      cta: t("devCta"),
      accent: "text-accent-cyan",
    },
    {
      href: "/projects/robotics-iot",
      icon: Cpu,
      title: t("iotTitle"),
      desc: t("iotDesc"),
      cta: t("iotCta"),
      accent: "text-accent-amber",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ href, icon: Icon, title, desc, cta, accent }) => (
          <Link
            key={href}
            href={href}
            className="group relative flex min-h-60 flex-col overflow-hidden rounded-2xl border border-border/80 bg-bg-elevated/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-cyan/30 hover:shadow-[0_18px_50px_rgba(0,0,0,0.2)]"
          >
            <div className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-accent-cyan/[0.035] blur-3xl transition-colors group-hover:bg-accent-cyan/10" />
            <div className="relative mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg-primary">
              <Icon className={accent} size={21} strokeWidth={1.8} />
            </div>
            <h3 className="relative font-display text-lg font-semibold text-text-primary">
              {title}
            </h3>
            <p className="relative mt-2 text-sm leading-relaxed text-text-muted">{desc}</p>
            <span className="relative mt-auto flex items-center justify-between pt-5 text-sm font-medium text-accent-cyan">
              {cta}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
