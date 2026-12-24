import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { Link } from "@/i18n/navigation";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{ locale: string; projectId: string }>;
};

export function generateStaticParams() {
  return projects.map(({ id }) => ({ projectId: id }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, projectId } = await params;
  setRequestLocale(locale);

  const project = projects.find((item) => item.id === projectId);
  if (!project) notFound();

  const t = await getTranslations("projects");
  const item = t.raw(`items.${project.id}`) as {
    title: string;
    outcome: string;
  };

  return (
    <>
      <PageHeader
        eyebrow={t("caseStudyTitle")}
        title={item.title}
        subtitle={item.outcome}
      />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ProjectSection project={project} />
        <Link
          href="/projects"
          className="mt-6 inline-block text-sm font-medium text-accent-cyan hover:underline"
        >
          ← {t("backToProjects")}
        </Link>
      </div>
    </>
  );
}
