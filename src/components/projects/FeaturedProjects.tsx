"use client";

import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { projects, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

type Filter = "all" | "networkSecurity" | "development" | "robotics" | "ai";

const skillToFilter: Record<string, Filter | undefined> = {
  Python: "development",
  Django: "development",
  GAN: "ai",
  "IEC 62443": "networkSecurity",
  WIDS: "networkSecurity",
  WIPS: "networkSecurity",
};

export function FeaturedProjects({ skillFilter }: { skillFilter?: string }) {
  const t = useTranslations("projects");
  const common = useTranslations("common");
  const [filter, setFilter] = useState<Filter>("all");

  const activeFilter = skillFilter
    ? (skillToFilter[skillFilter] ?? "all")
    : filter;

  const filtered = useMemo(() => {
    const list = projects.filter((p) => p.featured);
    if (activeFilter === "all") return list;
    const hasCategory = (category: ProjectCategory) =>
      list.filter(
        (project) =>
          project.category === category ||
          project.additionalCategories?.includes(category),
      );
    return hasCategory(activeFilter);
  }, [activeFilter]);

  const pills: { id: Filter; label: string }[] = [
    { id: "all", label: t("filterAll") },
    { id: "networkSecurity", label: t("filterNetworkSecurity") },
    { id: "development", label: t("filterDevelopment") },
    { id: "robotics", label: t("filterRobotics") },
    { id: "ai", label: t("filterAi") },
  ];

  return (
    <section id="projects" className="relative border-t border-border/70 bg-bg-primary/60">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-accent-cyan/[0.025] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent-cyan"
          >
            {common("viewAll")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {!skillFilter && (
          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label={t("filterLabel")}
          >
            {pills.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm",
                  filter === id
                    ? "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan shadow-[0_0_24px_rgba(34,211,238,0.06)]"
                    : "border-border/80 bg-bg-elevated/50 text-text-muted hover:border-border hover:bg-bg-elevated hover:text-text-primary",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div
          className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          aria-live="polite"
          aria-relevant="additions removals"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
