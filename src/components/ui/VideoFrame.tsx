import type { ReactNode } from "react";

// 16:9 frame with the green-to-violet border, 18 px inside the card edge.
// The inner shadow sits on top of the media and lets clicks through.
export default function VideoFrame({ children }: { children: ReactNode }) {
    return (
        <div className="video-frame">
            {children}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_26px_rgba(0,0,0,0.9)]" />
        </div>
    );
}
