import { projects } from "@/data/projects";
import { ProjectSection } from "./ProjectSection";

const devIds = [
  "gan-sr",
  "realtime-chat",
  "leaflancer",
];

export function DevelopmentSections() {
  const list = projects.filter((p) => devIds.includes(p.id));

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
      {list.map((project) => (
        <ProjectSection key={project.id} project={project} />
      ))}
    </div>
  );
}
