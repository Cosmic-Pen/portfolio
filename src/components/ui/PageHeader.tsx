type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-bg-elevated/40">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        {eyebrow && (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-cyan sm:text-xs">
            {eyebrow}
          </p>
        )}
        <h1
          className={`${eyebrow ? "mt-2 " : ""}font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl`}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-muted">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
