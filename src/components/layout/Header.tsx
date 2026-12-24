"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navKeys = [
  { href: "/", key: "home" },
  { href: "/projects", key: "projects" },
  { href: "/experience", key: "experience" },
  { href: "/engagements", key: "engagements" },
  { href: "/about", key: "about" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/projects")
      return pathname === "/projects" || pathname.startsWith("/projects/");
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-bg-primary/75 shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/15 to-accent-green/10 font-mono text-sm font-bold text-accent-cyan shadow-[0_0_24px_rgba(34,211,238,0.1)] transition-transform group-hover:rotate-3 group-hover:scale-105">
            HS
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-text-primary sm:block">
            Hedhli Saber
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-border/80 bg-bg-elevated/45 p-1 lg:flex"
          aria-label={t("mainMenu")}
        >
          {navKeys.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "relative rounded-full border border-transparent px-3 py-2 text-sm transition-all",
                isActive(href)
                  ? "border-accent-cyan/15 bg-accent-cyan/10 text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  : "text-text-muted hover:border-border/70 hover:bg-bg-primary/70 hover:text-text-primary",
              )}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <LanguageToggle />
          <Button href="/resume" variant="secondary" className="hidden sm:inline-flex">
            {t("resume")}
          </Button>
          <button
            type="button"
            className="rounded-xl border border-border bg-bg-elevated/70 p-2.5 text-text-muted transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t(open ? "closeMenu" : "openMenu")}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "border-t border-border/80 bg-bg-primary/95 shadow-xl backdrop-blur-xl lg:hidden",
          open ? "block" : "hidden",
        )}
        aria-hidden={!open}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          aria-label={t("mobileMenu")}
        >
          {navKeys.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "rounded-xl border border-transparent px-3 py-3 text-sm transition-colors",
                isActive(href)
                  ? "border-accent-cyan/15 bg-accent-cyan/10 text-accent-cyan"
                  : "text-text-muted hover:border-border hover:bg-bg-elevated hover:text-text-primary",
              )}
            >
              {t(key)}
            </Link>
          ))}
          <Link
            href="/resume"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-3 text-sm text-accent-cyan transition-colors hover:bg-bg-elevated"
          >
            {t("resume")}
          </Link>
        </nav>
      </div>
    </header>
  );
}