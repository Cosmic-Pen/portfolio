"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { SunMoon } from "lucide-react";

export function ThemeToggle() {
  const t = useTranslations("theme");
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.setAttribute(
      "aria-pressed",
      String(document.documentElement.dataset.theme === "light"),
    );
  }, []);

  const switchTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    event.currentTarget.setAttribute(
      "aria-pressed",
      String(nextTheme === "light"),
    );
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={switchTheme}
      aria-label={t("toggle")}
      aria-pressed="false"
      title={t("toggle")}
      className="rounded-xl border border-border bg-bg-elevated/70 p-2.5 text-text-muted transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
    >
      <SunMoon size={18} />
    </button>
  );
}
