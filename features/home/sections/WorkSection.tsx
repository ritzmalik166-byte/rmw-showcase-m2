import { InView } from "@/components/motion/InView";
import { RevealLine } from "@/components/motion/RevealLine";
import { RollText } from "@/components/motion/RollText";
import { ProjectCard } from "../components/ProjectCard";
import { allWorkHref, projects } from "../data/projects";

const word =
  "block translate-y-[100px] transition-transform duration-[1500ms] ease-expo group-data-visible/view:translate-y-0";

export function WorkSection() {
  return (
    <section id="work" className="gutter relative z-10 flex flex-col overflow-hidden bg-paper pt-[27px] pb-15 md:pt-[50px] md:pb-30">
      <RevealLine />
      <h2 className="title-section flex overflow-hidden pt-5 max-md:flex-col md:gap-[18px]">
        <InView amount={0.99}>
          <span className={`${word} delay-300`}>Selected</span>
        </InView>
        <InView amount={0.99} className="overflow-hidden">
          <span className={`${word} delay-400`}>Work</span>
        </InView>
      </h2>
      <ul className="mt-[47px] grid auto-rows-fr gap-10 md:mt-[70px] md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.caption} project={project} />
        ))}
      </ul>
      <RollText href={allWorkHref} className="mt-[67px] self-end md:mt-[30px] lg:mt-[50px]">
        View all
      </RollText>
    </section>
  );
}
