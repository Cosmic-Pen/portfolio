import { useTranslations } from "next-intl";
import { BookOpen, CircleAlert, ListChecks, Wrench } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectSectionProps = {
  project: Project;
};

export function ProjectSection({ project }: ProjectSectionProps) {
  const t = useTranslations("projects");
  const item = t.raw(`items.${project.id}`) as {
    caseStudy: {
      work: string[];
      learning: string[];
      scope?: string;
    };
  };
  const roleLabel = t(project.roleKey);
  const caseStudy = item.caseStudy;
  const workHeadingId = `${project.id}-case-study-work`;
  const learningHeadingId = `${project.id}-case-study-learning`;
  const scopeHeadingId = `${project.id}-case-study-scope`;
  const toolsHeadingId = `${project.id}-case-study-tools`;

  return (
    <section id={project.anchor} className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-bg-elevated/65 p-4 sm:px-5">
        <p className="text-sm text-text-muted">{roleLabel}</p>
        <span className="rounded-full border border-accent-amber/20 bg-accent-amber/5 px-3 py-1.5 font-mono text-[10px] text-accent-amber">
          {t(project.statusKey)}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <article
          aria-labelledby={workHeadingId}
          className="rounded-2xl border border-border/80 bg-bg-elevated/65 p-5 sm:p-6"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan">
            <ListChecks size={19} />
          </div>
          <h2
            id={workHeadingId}
            className="font-display text-lg font-semibold text-text-primary"
          >
            {t("caseStudyWork")}
          </h2>
          <ul className="mt-4 space-y-3">
            {caseStudy.work.map((entry) => (
              <li key={entry} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </article>

        <article
          aria-labelledby={learningHeadingId}
          className="rounded-2xl border border-border/80 bg-bg-elevated/65 p-5 sm:p-6"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-accent-green/20 bg-accent-green/5 text-accent-green">
            <BookOpen size={19} />
          </div>
          <h2
            id={learningHeadingId}
            className="font-display text-lg font-semibold text-text-primary"
          >
            {t("caseStudyLearning")}
          </h2>
          <ul className="mt-4 space-y-3">
            {caseStudy.learning.map((entry) => (
              <li key={entry} className="flex gap-3 text-sm leading-relaxed text-text-muted">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-green" />
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      {caseStudy.scope && (
        <aside
          aria-labelledby={scopeHeadingId}
          className="flex gap-3 rounded-2xl border border-accent-amber/20 bg-accent-amber/5 p-4 sm:px-5"
        >
          <CircleAlert className="mt-0.5 shrink-0 text-accent-amber" size={18} />
          <div>
            <h2
              id={scopeHeadingId}
              className="font-display text-sm font-semibold text-text-primary"
            >
              {t("caseStudyScope")}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              {caseStudy.scope}
            </p>
          </div>
        </aside>
      )}

      <section
        aria-labelledby={toolsHeadingId}
        className="rounded-2xl border border-border/80 bg-bg-elevated/65 p-5 sm:p-6"
      >
        <div className="flex items-center gap-2 text-accent-cyan">
          <Wrench size={17} />
          <h2
            id={toolsHeadingId}
            className="font-display text-base font-semibold text-text-primary"
          >
            {t("caseStudyTools")}
          </h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border/80 bg-bg-primary/65 px-3 py-1.5 font-mono text-[10px] text-text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </section>
  );
}
