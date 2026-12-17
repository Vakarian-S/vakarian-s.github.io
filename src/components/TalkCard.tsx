import Image from "next/image";
import type { Talk } from "@/data/projects";
import GrimButton from "@/components/ui/GrimButton";
import VideoFrame from "@/components/ui/VideoFrame";

// The ECS talk: same layout as a large project card, with the title slide on the left.
export default function TalkCard({ talk }: { talk: Talk }) {
    return (
        <div className="panel panel-wide">
            <div className="flex flex-wrap items-stretch">
                <div className="min-w-0 flex-[1_1_460px]">
                    <VideoFrame>
                        <Image
                            src={talk.preview}
                            alt="Title slide of the ECS deck"
                            fill
                            sizes="(min-width: 761px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </VideoFrame>
                </div>
                <div className="box-border flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-[18px] p-[clamp(28px,4vw,48px)]">
                    <h2 className="m-0 font-display text-[clamp(34px,3.6vw,48px)] leading-[1.05] font-extrabold text-text-heading">
                        {talk.title}
                    </h2>
                    <p className="m-0 text-[19px] leading-[1.55] text-text-muted">{talk.blurb}</p>
                    <div>
                        {/* The deck is a static file outside the Next routes, so it opens as a plain link */}
                        <GrimButton href={talk.href} external>Open the slides</GrimButton>
                    </div>
                </div>
            </div>
        </div>
    );
}
