import Hero from "@/components/Hero";
import WorkFrame from "@/components/WorkFrame";
import GrimButton from "@/components/ui/GrimButton";

export default function HomePage() {
    return (
        <>
            <Hero />
            <WorkFrame
                heading={<h2 className="m-0 font-display text-5xl font-extrabold text-text-heading">Projects</h2>}
                smallCount={3}
                footer={
                    <div className="mt-9 flex justify-center">
                        <GrimButton href="/projects">See all projects</GrimButton>
                    </div>
                }
            />
        </>
    );
}
