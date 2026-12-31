import Image from "next/image";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { TextLink } from "@/components/ui/TextLink";
import type { Project } from "../data/projects";

/** Wide cards fill two columns. Cards with an `href` swap their caption for "View project" on hover. */
export function ProjectCard({ project }: { project: Project }) {
  const { caption, alt, wide, href } = project;

  const card = (
    <figure className="group">
      <figcaption className="caption mb-3 text-caption lg:mb-[18px] lg:max-2xl:flex lg:max-2xl:min-h-[2.8em] lg:max-2xl:items-end">
        <span className={href ? "group-hover:hidden" : ""}>{caption}</span>
        {href && <span className="hidden group-hover:inline">View project</span>}
      </figcaption>
      <div className="relative aspect-[923/519] overflow-hidden bg-ink/5">
        {"video" in project ? (
          <LoopVideo name={project.video} type="webm" label={alt} className="absolute inset-0 size-full object-cover" />
        ) : (
          // The files are already small and compressed, so they are served as they are.
          <Image src={`/images/work/${project.image}`} alt={alt} fill unoptimized className="object-cover" />
        )}
      </div>
    </figure>
  );

  return (
    <li className={wide ? "sm:col-span-2" : ""}>
      {href ? <TextLink href={href} className="block hover:no-underline">{card}</TextLink> : card}
    </li>
  );
}
