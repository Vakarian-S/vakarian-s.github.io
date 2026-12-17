import type { Project } from "@/data/projects";
import VideoFacade from "@/components/VideoFacade";
import Callout from "@/components/ui/Callout";
import GrimButton from "@/components/ui/GrimButton";
import Tags from "@/components/ui/Tags";
import VideoFrame from "@/components/ui/VideoFrame";

type ProjectCardProps = {
    project: Project;
    variant?: "large" | "small";
};

function Media({ project, size }: { project: Project; size: "large" | "small" }) {
    return (
        <VideoFrame>
            {project.videoSrc ? (
                <VideoFacade videoSrc={project.videoSrc} poster={project.poster} title={project.title} size={size} />
            ) : null}
        </VideoFrame>
    );
}

function Buttons({ project }: { project: Project }) {
    return (
        <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-3.5">
            <GrimButton href={project.githubUrl} small external>GitHub</GrimButton>
            <GrimButton href={`/projects/${project.slug}`} small>Details</GrimButton>
            {project.externalLink ? (
                <GrimButton href={project.externalLink.url} small external>{project.externalLink.label}</GrimButton>
            ) : null}
        </div>
    );
}

// Large: media left, text right on desktop; media on top on phones.
// Small: media on top, a short blurb and the short tag list.
export default function ProjectCard({ project, variant = "large" }: ProjectCardProps) {
    if (variant === "small") {
        return (
            <article className="panel h-full">
                <div className="flex h-full flex-col">
                    <Media project={project} size="small" />
                    <div className="flex flex-col gap-2.5 px-[26px] pt-[22px] pb-[26px]">
                        <h3 className="m-0 font-display text-2xl font-extrabold text-text-heading">{project.title}</h3>
                        <p className="m-0 text-base leading-normal text-text-muted">{project.cardBlurb}</p>
                        <Tags items={project.cardSkills ?? project.skills} />
                        <Buttons project={project} />
                    </div>
                </div>
            </article>
        );
    }

    return (
        <article className="panel panel-wide">
            <div className="flex flex-wrap items-center">
                <div className="min-w-0 flex-[1_1_460px]">
                    <Media project={project} size="large" />
                </div>
                <div className="box-border flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-4 p-[clamp(28px,4vw,48px)]">
                    <h3 className="m-0 font-display text-[clamp(34px,3.6vw,48px)] leading-[1.05] font-extrabold text-text-heading">
                        {project.title}
                    </h3>
                    {project.status ? <Callout text={project.status} tone="status" /> : null}
                    {project.highlight ? <Callout text={project.highlight} tone="award" /> : null}
                    <p className="m-0 text-lg leading-normal text-text-muted">{project.cardBlurb}</p>
                    <Tags items={project.skills} />
                    <Buttons project={project} />
                </div>
            </div>
        </article>
    );
}
