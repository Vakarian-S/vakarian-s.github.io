import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Projects } from "@/data/projects";
import { getProjectDiagram } from "@/components/ProjectDiagram";
import VideoFacade from "@/components/VideoFacade";
import Callout from "@/components/ui/Callout";
import GrimButton from "@/components/ui/GrimButton";
import OrnateButton from "@/components/ui/OrnateButton";
import Separator from "@/components/ui/Separator";
import Tags from "@/components/ui/Tags";
import VideoFrame from "@/components/ui/VideoFrame";
import { EMAIL } from "@/lib/links";

type PageProps = {
    params: Promise<{ slug: string }>;
};

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="flex flex-col gap-4">
            <h2 className="m-0 font-display text-[34px] leading-[1.05] font-extrabold text-text-heading">{title}</h2>
            {children}
        </section>
    );
}

const crumbLink = "text-bronze-light no-underline hover:text-green";

// Title and callout at the top inside the big frame, a large video, then sections between bronze separators.
// The ornate "Email me" button closes the page; it is the page's only ornate button.
export default async function ProjectDetailPage(props: PageProps) {
    const { slug } = await props.params;
    const project = Projects.find((item) => item.slug === slug);
    if (!project) notFound();

    const diagram = getProjectDiagram(project.slug);
    const paragraphs = project.description.split(/\n\s*\n/);

    return (
        <div className="pt-12 desk:pt-[72px]">
            <div className="big-frame">
                <div aria-hidden="true" className="frame-line" />

                <article className="mx-auto flex max-w-[960px] flex-col gap-10 px-4 pb-20 desk:px-6">
                    <header className="flex flex-col gap-5">
                        <nav aria-label="Breadcrumb" className="text-sm font-semibold tracking-[0.08em] text-text-small">
                            <Link href="/" className={crumbLink}>Home</Link>
                            <span aria-hidden="true" className="mx-2">/</span>
                            <Link href="/projects" className={crumbLink}>Projects</Link>
                            <span aria-hidden="true" className="mx-2">/</span>
                            <span aria-current="page">{project.title}</span>
                        </nav>
                        <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[1.02] font-extrabold text-text-heading">
                            {project.title}
                        </h1>
                        {project.status ? <Callout text={project.status} tone="status" /> : null}
                        {project.highlight ? <Callout text={project.highlight} tone="award" /> : null}
                        <div className="flex flex-wrap gap-x-5 gap-y-3.5">
                            <GrimButton href={project.githubUrl} small external>View on GitHub</GrimButton>
                            {project.externalLink ? (
                                <GrimButton href={project.externalLink.url} small external>{project.externalLink.label}</GrimButton>
                            ) : null}
                            <GrimButton href="/projects" small>Back to Projects</GrimButton>
                        </div>
                    </header>

                    {project.videoSrc ? (
                        <div className="panel">
                            <VideoFrame>
                                <VideoFacade videoSrc={project.videoSrc} poster={project.poster} title={project.title} />
                            </VideoFrame>
                        </div>
                    ) : null}

                    <Separator />

                    <Section title="Overview">
                        {paragraphs.map((paragraph) => (
                            <p key={paragraph.slice(0, 40)} className="m-0 max-w-[70ch] text-lg leading-[1.6] text-text-muted">
                                {paragraph}
                            </p>
                        ))}
                    </Section>

                    {diagram ? (
                        <>
                            <Separator />
                            <Section title="Architecture">
                                <p className="m-0 text-lg text-text-muted">{diagram.caption}</p>
                                <div className="panel overflow-x-auto p-4 desk:p-6">{diagram.render()}</div>
                            </Section>
                        </>
                    ) : null}

                    <Separator />

                    <Section title="Skills Highlighted">
                        <Tags items={project.skills} />
                    </Section>

                    <Separator />

                    <div className="flex justify-center py-4">
                        <OrnateButton href={`mailto:${EMAIL}`} label="Email me" />
                    </div>
                </article>
            </div>
        </div>
    );
}

export function generateStaticParams() {
    return Projects.map((project) => ({ slug: project.slug }));
}
