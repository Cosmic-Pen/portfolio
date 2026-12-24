"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowUpRight,
  Brain,
  Code2,
  Cpu,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

const categoryColors: Record<ProjectCategory, string> = {
  development: "text-accent-cyan",
  robotics: "text-accent-amber",
  ai: "text-accent-green",
  networkSecurity: "text-accent-green",
  entrepreneurship: "text-accent-amber",
};

const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  development: Code2,
  robotics: Cpu,
  ai: Brain,
  networkSecurity: ShieldCheck,
  entrepreneurship: Lightbulb,
};

const projectMarks: Record<string, string> = {
  wids: "802.11",
  wips: "PPO",
  "gan-sr": "4×",
  "realtime-chat": "RT",
  "smart-campus": "IoT",
  taktikprod: "TP",
  leaflancer: "LL",
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const t = useTranslations("projects");
  const item = t.raw(`items.${project.id}`) as {
    title: string;
    outcome: string;
  };
  const categories = [
    project.category,
    ...(project.additionalCategories ?? []),
  ];

  const roleLabel = t(project.roleKey);
  const status = t(project.statusKey);
  const CategoryIcon = categoryIcons[project.category];

  return (
    <motion.article
      id={project.anchor}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-bg-elevated/75 shadow-[0_16px_50px_rgba(0,0,0,0.16)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-accent-cyan/35 hover:shadow-[0_24px_70px_rgba(34,211,238,0.1)]"
    >
      <div className="relative isolate flex h-36 items-center justify-between overflow-hidden border-b border-border/70 bg-bg-primary px-6">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br to-transparent opacity-90",
            project.category === "networkSecurity" && "from-accent-green/10",
            project.category === "development" && "from-accent-cyan/10",
            project.category === "robotics" && "from-accent-amber/10",
            project.category === "ai" && "from-accent-green/10",
            project.category === "entrepreneurship" && "from-accent-amber/10",
          )}
        />
        <div className="grid-bg absolute inset-0 opacity-35" />
        <div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-accent-cyan/5 blur-3xl transition-colors duration-500 group-hover:bg-accent-cyan/10" />
        <div className="relative flex w-full items-center justify-between">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-bg-elevated/80 shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-105",
              categoryColors[project.category],
            )}
          >
            <CategoryIcon size={21} strokeWidth={1.7} />
          </div>
          <span className="select-none font-display text-5xl font-bold tracking-tight text-text-primary/10 transition-colors duration-300 group-hover:text-text-primary/20">
            {projectMarks[project.id] ?? project.id.toUpperCase()}
          </span>
        </div>
        <div className="absolute bottom-3 left-5 flex flex-wrap gap-1.5">
          {categories.map((category) => (
            <span
              key={category}
              className={cn(
                "rounded-full border border-white/10 bg-bg-primary/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider backdrop-blur",
                categoryColors[category] ?? "text-text-muted",
              )}
            >
              {t(`category.${category}`)}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold text-text-primary">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
          {item.outcome}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border/80 bg-bg-primary/65 px-2.5 py-1 font-mono text-[10px] text-text-muted transition-colors group-hover:border-border"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <p className="text-xs text-text-muted">{roleLabel}</p>
          <p className="rounded-full border border-accent-amber/15 bg-accent-amber/5 px-2.5 py-1 font-mono text-[9px] text-accent-amber">
            {status}
          </p>
        </div>
        <Link
          href={project.link}
          className="mt-4 flex items-center justify-between rounded-xl border border-border/80 bg-bg-primary/60 px-3.5 py-3 text-sm font-medium text-text-primary transition-all group-hover:border-accent-cyan/25 group-hover:bg-accent-cyan/5 group-hover:text-accent-cyan"
        >
          {t("viewCaseStudy")}
          <ArrowUpRight
            size={16}
            className="text-accent-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </motion.article>
  );
}
