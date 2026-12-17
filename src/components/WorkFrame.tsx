import type { ReactNode } from "react";
import { EcsTalk, Projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import TalkCard from "@/components/TalkCard";
import Separator from "@/components/ui/Separator";

type WorkFrameProps = {
    heading: ReactNode; // the title block at the top of the frame
    smallCount?: number; // how many small cards to show; all of them when left out
    footer?: ReactNode; // shown under the small-card grid
};

// The big frame that holds all the work, in the same order on every page:
// the two flagship projects, the ECS talk, then the small-card grid.
export default function WorkFrame({ heading, smallCount, footer }: WorkFrameProps) {
    const largeProjects = Projects.slice(0, 2);
    const smallProjects = Projects.slice(2, smallCount === undefined ? undefined : 2 + smallCount);

    return (
        <div className="big-frame">
            <div aria-hidden="true" className="frame-line" />

            <section id="work" className="mx-auto flex max-w-[1240px] flex-col gap-9 px-4 pb-28 desk:px-6">
                <Reveal className="flex flex-col items-center gap-3 text-center">{heading}</Reveal>
                <div className="grid grid-cols-1 gap-8">
                    {largeProjects.map((project) => (
                        <Reveal key={project.slug}>
                            <ProjectCard project={project} variant="large" />
                        </Reveal>
                    ))}
                </div>
            </section>

            <Reveal variant="draw" className="-mt-12 mb-16">
                <Separator />
            </Reveal>

            {/* The talk sits above the small projects on purpose: it matters more */}
            <section id="teaching" aria-label="Teaching" className="mx-auto max-w-[1240px] px-4 pb-28 desk:px-6">
                <Reveal>
                    <TalkCard talk={EcsTalk} />
                </Reveal>
            </section>

            <Reveal variant="draw" className="-mt-12 mb-16">
                <Separator />
            </Reveal>

            <section aria-label="More projects" className="mx-auto max-w-[1240px] px-4 pb-20 desk:px-6">
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5">
                    {smallProjects.map((project, index) => (
                        <Reveal key={project.slug} delay={(index % 3) * 90} className="h-full">
                            <ProjectCard project={project} variant="small" />
                        </Reveal>
                    ))}
                </div>
                {footer}
            </section>
        </div>
    );
}
