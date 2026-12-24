import { useTranslations } from "next-intl";
import { Network, Bot, Code2 } from "lucide-react";

export function TrustStrip() {
  const t = useTranslations("trust");

  const items = [
    { icon: Network, text: t("ccna") },
    { icon: Bot, text: t("enigrobots") },
    { icon: Code2, text: t("stack") },
  ];

  return (
    <section className="border-b border-border/70 bg-bg-elevated/35">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {items.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="group flex items-center gap-3 rounded-xl border border-border/70 bg-bg-primary/50 px-4 py-4 transition-colors hover:border-accent-cyan/25 hover:bg-bg-primary/75"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/15 bg-accent-cyan/5 text-accent-cyan transition-colors group-hover:bg-accent-cyan/10">
                <Icon size={17} />
              </span>
              <p className="text-sm leading-relaxed text-text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
