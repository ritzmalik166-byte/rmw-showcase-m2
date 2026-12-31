import { TextLink } from "@/components/ui/TextLink";
import { ProjectCard } from "../components/ProjectCard";
import { allWorkHref, projects } from "../data/projects";

export function WorkSection() {
  return (
    <section id="work" className="flex flex-col px-5">
      <h2 className="title-section border-t border-ink pt-5">Selected work</h2>
      {/* On tablets, small cards move up to pair off so no gaps are left beside them. */}
      <ul className="mt-10 grid gap-5 sm:grid-flow-row-dense sm:grid-cols-2 lg:mt-[67px] lg:grid-flow-row lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.caption} project={project} />
        ))}
      </ul>
      <TextLink href={allWorkHref} className="label mt-10 self-end lg:mt-[50px]">
        View all
      </TextLink>
    </section>
  );
}
