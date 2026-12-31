import Image from "next/image";
import Link from "next/link";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { Project } from "../data/projects";

const swap = "transition-opacity duration-350 ease-expo";

/** On hover the caption fades into "View project". */
export function ProjectCard({ project }: { project: Project }) {
  const { caption, alt, wide, wideOnTablet, href } = project;

  const card = (
    <figure className="group flex flex-col gap-4">
      <figcaption className="caption relative min-h-[13px] text-caption">
        <span className={`block group-hover:opacity-0 ${swap}`}>{caption}</span>
        <span aria-hidden="true" className={`absolute top-0 left-0 opacity-0 group-hover:opacity-100 ${swap}`}>
          View project
        </span>
      </figcaption>
      <div className="relative aspect-video overflow-hidden">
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
    <li className={`${wideOnTablet ? "md:col-span-2" : ""} ${wide ? "lg:col-span-2" : ""}`}>
      {href ? <Link href={href} className="block">{card}</Link> : card}
    </li>
  );
}
