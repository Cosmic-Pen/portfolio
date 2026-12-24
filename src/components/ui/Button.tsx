import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
  download?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  download,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan";

  const variants = {
    primary:
      "bg-accent-cyan text-button-primary-text hover:brightness-110 glow-cyan",
    secondary:
      "border border-border bg-bg-elevated text-text-primary hover:border-accent-cyan/50",
    ghost: "text-accent-cyan hover:bg-bg-elevated",
  };

  const classes = cn(base, variants[variant], className);

  if (external || download) {
    return (
      <a
        href={href}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        download={download}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
