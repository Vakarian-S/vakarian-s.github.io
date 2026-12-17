"use client";

import * as React from "react";
import Image from "next/image";
import { getYouTubeId } from "@/lib/youtube";

type VideoFacadeProps = {
    videoSrc: string;
    poster?: string; // custom thumbnail, used instead of YouTube's
    title: string;
    size?: "large" | "small";
};

// Click-to-load YouTube player. It fills its parent, which sets the 16:9 shape.
// Only the thumbnail loads up front; the player loads on click.
export default function VideoFacade({ videoSrc, poster, title, size = "large" }: VideoFacadeProps) {
    const [playing, setPlaying] = React.useState(false);
    // YouTube only makes the large thumbnail for some videos, so fall back to the small one
    const [thumb, setThumb] = React.useState<"maxresdefault" | "hqdefault">("maxresdefault");
    const id = getYouTubeId(videoSrc);

    if (!id || playing) {
        return (
            <iframe
                className="absolute inset-0 size-full border-0"
                src={id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : videoSrc}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
            />
        );
    }

    const diamond = size === "large" ? "size-[72px]" : "size-12";
    const arrow = size === "large" ? "size-[26px]" : "size-[18px]";

    return (
        <button
            type="button"
            aria-label={`Play video: ${title}`}
            onClick={() => setPlaying(true)}
            className="group/play absolute inset-0 block size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bronze-bright"
        >
            <Image
                src={poster ?? `https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
                alt=""
                fill
                unoptimized
                loading="lazy"
                sizes="(min-width: 761px) 50vw, 100vw"
                onError={() => setThumb("hqdefault")}
                onLoad={(e) => {
                    // A missing large thumbnail comes back as a 120px placeholder, not an error
                    if (!poster && e.currentTarget.naturalWidth <= 120) setThumb("hqdefault");
                }}
                className="object-cover"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-black/25" />
            {/* Green diamond play button. The glow sits on a wrapper, because clip-path would cut it off. */}
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <span className="drop-shadow-[0_0_12px_var(--green)] transition-[filter] duration-150 group-hover/play:brightness-115">
                    <span
                        className={`flex items-center justify-center bg-green [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)] ${diamond}`}
                    >
                        <svg viewBox="0 0 24 24" className={arrow}>
                            <path d="M8 5v14l11-7z" fill="#07130f" />
                        </svg>
                    </span>
                </span>
            </span>
        </button>
    );
}
