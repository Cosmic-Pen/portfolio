"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SignalMap } from "./SignalMap";
import { resumeFiles } from "@/lib/links";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const resumePath = locale === "fr" ? resumeFiles.fr : resumeFiles.en;

  return (
    <section className="relative isolate overflow-hidden border-b border-border/70">
      <div className="grid-bg absolute inset-0 opacity-30" />
      <div
        className="pointer-events-none absolute -right-40 -top-52 h-[34rem] w-[34rem] rounded-full bg-accent-cyan/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-72 -left-48 h-[34rem] w-[34rem] rounded-full bg-accent-green/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-24">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted sm:text-xs">
            {t("eyebrow")}
          </p>

          <h1 className="mt-5 font-display text-5xl font-bold tracking-[-0.06em] text-text-primary sm:text-6xl lg:text-7xl">
            {t("name")}
          </h1>

          <p className="mt-5 font-display text-xl font-medium leading-snug text-text-primary sm:text-2xl">
            {t("tagline")}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent-green/20 bg-accent-green/5 px-3 py-1.5 text-xs font-medium text-accent-green">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
            </span>
            {t("availability")}
          </div>

          <p className="mt-5 max-w-xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
            {t("subhead")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/projects" variant="primary" className="rounded-xl px-5 py-3">
              {t("ctaProjects")}
            </Button>
            <Button href={resumePath} download variant="secondary" className="rounded-xl px-5 py-3">
              <Download size={15} className="mr-2" />
              {t("ctaResume")}
            </Button>
            <Button
              href="mailto:saberhedhli001@gmail.com"
              variant="ghost"
              external
              className="rounded-xl px-4 py-3"
            >
              <Mail size={15} className="mr-2" />
              {t("ctaPfe")}
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative flex w-full flex-col items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-accent-cyan/15 via-transparent to-accent-green/10 blur-2xl" />
            <div className="relative h-72 w-56 overflow-hidden rounded-[1.75rem] border border-white/10 bg-bg-elevated shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:h-80 sm:w-64">
              <Image
                src="/images/profile.png"
                alt={t("name")}
                fill
                priority
                sizes="(max-width: 640px) 224px, 256px"
                className="object-cover object-[center_20%] brightness-110 contrast-105 saturate-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/85 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-bg-primary/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-primary backdrop-blur-md">
                {t("photoCaption")}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[22rem] rounded-2xl border border-border/80 bg-bg-elevated/65 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-md">
            <div className="flex items-center justify-between px-3 pb-1">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-text-muted">
                {t("mapLabel")}
              </p>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-accent-green">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                {t("mapStatus")}
              </span>
            </div>
            <SignalMap />
          </div>
        </motion.div>
      </div>

      <div className="relative flex justify-center pb-8">
        <a
          href="#projects"
          className="group flex flex-col items-center gap-1.5 text-text-muted transition-colors hover:text-accent-cyan"
          aria-label={t("scrollProjects")}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">
            {t("scrollProjects")}
          </span>
          <ArrowDown size={14} className="transition-transform group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}