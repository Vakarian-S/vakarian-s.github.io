"use client";

import * as React from "react";
import Image from "next/image";
import { getYouTubeId } from "@/lib/youtube";

type VideoFacadeProps = {
    videoSrc?: string;
    poster?: string; // custom thumbnail, used instead of YouTube's
    title: string;
    tone?: "dark" | "light";
    className?: string;
};

function Placeholder(props: { tone: "dark" | "light"; className: string }) {
    const dark = props.tone === "dark";

    return (
        <div
            className={`relative flex w-full aspect-video flex-col items-center justify-center gap-3 ${
                dark ? "bg-navy-800" : "bg-brand-50"
            } ${props.className}`}
        >
            {dark ? (
                <>
                    <Image
                        src="/engine-capture.jpg"
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-black/60" />
                </>
            ) : (
                <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                        backgroundImage: "radial-gradient(rgb(33 36 99 / 0.3) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                    }}
                />
            )}
            <span
                aria-hidden="true"
                className={`relative flex size-14 items-center justify-center rounded-full border-2 ${
                    dark ? "border-gold-300" : "border-gold-600"
                }`}
            >
                <svg viewBox="0 0 24 24" className={`ml-1 h-6 w-6 ${dark ? "fill-gold-300" : "fill-gold-600"}`}>
                    <path d="M8 5v14l11-7z" />
                </svg>
            </span>
            <p className={`relative text-sm uppercase tracking-[0.06em] ${dark ? "text-brand-100" : "text-brand-500"}`}>
                Capture coming soon
            </p>
        </div>
    );
}

export default function VideoFacade(props: VideoFacadeProps) {
    const { videoSrc, poster, title, tone = "dark", className = "" } = props;
    const [playing, setPlaying] = React.useState(false);
    // YouTube only makes the large thumbnail for some videos, so fall back to the small one
    const [thumb, setThumb] = React.useState<"maxresdefault" | "hqdefault">("maxresdefault");
    const id = videoSrc ? getYouTubeId(videoSrc) : null;

    if (!videoSrc) {
        return <Placeholder tone={tone} className={className} />;
    }

    if (!id) {
        return (
            <iframe
                className={`w-full aspect-video border-0 ${className}`}
                src={videoSrc}
                title={title}
                allowFullScreen
            />
        );
    }

    if (playing) {
        return (
            <iframe
                className={`w-full aspect-video border-0 ${className}`}
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
            />
        );
    }

    return (
        <button
            type="button"
            aria-label={`Play video: ${title}`}
            onClick={() => setPlaying(true)}
            className={`group/play relative block w-full aspect-video overflow-hidden ${className}`}
        >
            <Image
                src={poster ?? `https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
                alt=""
                fill
                unoptimized
                loading="lazy"
                sizes="(min-width: 1024px) 55vw, 100vw"
                onError={() => setThumb("hqdefault")}
                onLoad={(e) => {
                    // A missing large thumbnail comes back as a 120px placeholder, not an error
                    if (!poster && e.currentTarget.naturalWidth <= 120) setThumb("hqdefault");
                }}
                className="object-cover transition-transform duration-250 ease-out-quint motion-safe:group-hover:scale-103"
            />
            {poster ? null : <span className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />}
            <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-950/80 transition-[background-color,transform] duration-160 ease-out-quint group-hover:bg-brand-500 motion-safe:group-active/play:scale-95">
                    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </span>
            </span>
        </button>
    );
}
