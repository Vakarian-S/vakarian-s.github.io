import WorkFrame from "@/components/WorkFrame";

export default function ProjectsPage() {
    return (
        <div className="pt-12 desk:pt-[72px]">
            <WorkFrame
                heading={
                    <>
                        <h1 className="m-0 font-display text-5xl font-extrabold text-text-heading">Projects</h1>
                        <p className="m-0 max-w-[60ch] text-lg text-text-muted">
                            A complete list of my featured work. Open a project to see the full breakdown and links.
                        </p>
                    </>
                }
            />
        </div>
    );
}
