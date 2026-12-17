import { useId } from "react";
import s from "./OrnateButton.module.css";

// One end of the button: the pointed arch with its spurs. The right end mirrors it.
const END = "M 42 12 H 26 Q 8 20 3 38 Q 8 56 26 64 H 42 V 60 H 28 Q 14 52 10 38 Q 14 24 28 16 H 42 Z M 8 24 L 2 18 L 11 21 Z M 8 52 L 2 58 L 11 55 Z M 4 38 L 0 38 L 4 35 Z M 4 38 L 0 38 L 4 41 Z";
const ARC = "M 42 21 H 29 Q 17 27 14 38 Q 17 49 29 55 H 42 V 54 H 29.4 Q 18 48 15.2 38 Q 18 28 29.4 22 H 42 Z";
const PLATE = "M42 4 H28 Q14 12 10 26 Q14 40 28 48 H172 Q186 40 190 26 Q186 12 172 4 Z";
const MIRROR = "translate(200,0) scale(-1,1)";
const RAILS = "M42 12 H158 V16 H42 Z M42 60 H158 V64 H42 Z";
const CREST_TOP = "M100 2 L105 10 L100 16 L95 10 Z M83 14 L95 10 L96 15 Z M117 14 L105 10 L104 15 Z";
const CREST_BOTTOM = "M100 74 L105 66 L100 60 L95 66 Z M83 62 L95 66 L96 61 Z M117 62 L105 66 L104 61 Z";

// The single most important action on a page: the bronze "Lancet Arch" button.
// Copied from the reference page's .ob element: one SVG with ONE shared metal gradient,
// plus a separate glow SVG on top. Do not split it into pieces.
export default function OrnateButton({ href, label }: { href: string; label: string }) {
    // Unique gradient ids, so two copies on a page never collide
    const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
    const metal = `obMetal${uid}`;
    const plate = `obPlate${uid}`;
    const line = `obLine${uid}`;
    const halo = `obHalo${uid}`;
    const clip = `obClip${uid}`;

    return (
        <a className={s.ob} href={href}>
            <svg viewBox="0 0 200 76" aria-hidden="true">
                <defs>
                    <linearGradient id={metal} gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="0" y2="64">
                        <stop offset="0" stopColor="#d8b890" />
                        <stop offset=".025" stopColor="#c4a27a" />
                        <stop offset=".077" stopColor="#5e4632" />
                        <stop offset=".2" stopColor="#b08a62" />
                        <stop offset=".35" stopColor="#8e6c4a" />
                        <stop offset=".5" stopColor="#46341f" />
                        <stop offset=".7" stopColor="#a8835a" />
                        <stop offset=".923" stopColor="#c49c70" />
                        <stop offset=".96" stopColor="#6e5238" />
                        <stop offset="1" stopColor="#2e2218" />
                    </linearGradient>
                    <linearGradient id={plate} gradientUnits="userSpaceOnUse" x1="0" y1="16" x2="0" y2="60">
                        <stop offset="0" stopColor="#1b1e23" />
                        <stop offset=".6" stopColor="#0c0e10" />
                        <stop offset="1" stopColor="#07080a" />
                    </linearGradient>
                    <linearGradient id={line} x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#f3dcbc" stopOpacity="0" />
                        <stop offset=".5" stopColor="#f3dcbc" />
                        <stop offset="1" stopColor="#f3dcbc" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id={halo}>
                        <stop offset="0" stopColor="#e4ffcc" stopOpacity=".5" />
                        <stop offset=".2" stopColor="#9be35a" stopOpacity=".3" />
                        <stop offset=".55" stopColor="#9be35a" stopOpacity=".12" />
                        <stop offset="1" stopColor="#9be35a" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* 1 px black outline: every outer shape again, stroked 2 units wide. The fills drawn
                    next cover the inner half of the stroke, so 1 px shows around the silhouette. */}
                <g fill="#000" stroke="#000" strokeWidth="2" strokeLinejoin="round">
                    <path transform="translate(0,12)" d={PLATE} />
                    <path d={END} />
                    <path transform={MIRROR} d={END} />
                    <path d={RAILS} />
                    <path d={CREST_TOP} />
                    <path d={CREST_BOTTOM} />
                </g>

                {/* Inner plate */}
                <g transform="translate(0,12)">
                    <path d={PLATE} fill={`url(#${plate})`} />
                </g>

                {/* All metal shares one gradient, so the shine bands run straight across the joins */}
                <g fill={`url(#${metal})`}>
                    <path d={END} />
                    <path transform={MIRROR} d={END} />
                    <path d={RAILS} />
                    <path d={CREST_TOP} />
                    <path d={CREST_BOTTOM} />
                </g>

                {/* Engraved inner arcs and the top-edge highlight */}
                <path d={ARC} fill="#0b0c0e" opacity=".55" />
                <path transform={MIRROR} d={ARC} fill="#0b0c0e" opacity=".55" />
                <path d="M3.6 37 Q9 20.6 26 12.7 H174 Q191 20.6 196.4 37" fill="none" stroke="#f3dcbc" strokeWidth=".7" opacity=".4" />

                {/* Faint light lines inside the rails */}
                <rect className={s.obl} x="54" y="19" width="92" height="1" fill={`url(#${line})`} />
                <rect className={s.obl} x="54" y="56" width="92" height="1" fill={`url(#${line})`} />

                {/* Left end gem */}
                <g className={s.obgem}>
                    <path d="M24 38 L28 32 L28 38 Z" fill="#5fd07a" />
                    <path d="M28 32 L32 38 L28 38 Z" fill="#3a9e52" />
                    <path d="M24 38 L28 38 L28 44 Z" fill="#2a7a42" />
                    <path d="M28 38 L32 38 L28 44 Z" fill="#164a2a" />
                    <path d="M28 32 L32 38 L28 44 L24 38 Z" fill="none" stroke="#050d08" strokeWidth="0.8" />
                    <path d="M25.12 36.92 L27.2 33.68 L27.6 34.28 L25.6 37.4 Z" fill="#ffffff" opacity=".85" />
                    <path className={s.gl} d="M28 32 L32 38 L28 44 L24 38 Z" fill="url(#gemGlow)" />
                </g>
                {/* Right end gem */}
                <g className={s.obgem}>
                    <path d="M168 38 L172 32 L172 38 Z" fill="#5fd07a" />
                    <path d="M172 32 L176 38 L172 38 Z" fill="#3a9e52" />
                    <path d="M168 38 L172 38 L172 44 Z" fill="#2a7a42" />
                    <path d="M172 38 L176 38 L172 44 Z" fill="#164a2a" />
                    <path d="M172 32 L176 38 L172 44 L168 38 Z" fill="none" stroke="#050d08" strokeWidth="0.8" />
                    <path d="M169.12 36.92 L171.2 33.68 L171.6 34.28 L169.6 37.4 Z" fill="#ffffff" opacity=".85" />
                    <path className={s.gl} d="M172 32 L176 38 L172 44 L168 38 Z" fill="url(#gemGlow)" />
                </g>
                {/* Top crest gem */}
                <g className={s.obgem}>
                    <path d="M97.8 10 L100 6.4 L100 10 Z" fill="#5fd07a" />
                    <path d="M100 6.4 L102.2 10 L100 10 Z" fill="#3a9e52" />
                    <path d="M97.8 10 L100 10 L100 13.6 Z" fill="#2a7a42" />
                    <path d="M100 10 L102.2 10 L100 13.6 Z" fill="#164a2a" />
                    <path d="M100 6.4 L102.2 10 L100 13.6 L97.8 10 Z" fill="none" stroke="#050d08" strokeWidth="0.7" />
                    <path d="M98.416 9.352 L99.56 7.408 L99.78 7.768 L98.68 9.64 Z" fill="#ffffff" opacity=".85" />
                    <path className={s.gl} d="M100 6.4 L102.2 10 L100 13.6 L97.8 10 Z" fill="url(#gemGlow)" />
                </g>
                {/* Bottom crest gem */}
                <g className={s.obgem}>
                    <path d="M97.8 66 L100 62.4 L100 66 Z" fill="#5fd07a" />
                    <path d="M100 62.4 L102.2 66 L100 66 Z" fill="#3a9e52" />
                    <path d="M97.8 66 L100 66 L100 69.6 Z" fill="#2a7a42" />
                    <path d="M100 66 L102.2 66 L100 69.6 Z" fill="#164a2a" />
                    <path d="M100 62.4 L102.2 66 L100 69.6 L97.8 66 Z" fill="none" stroke="#050d08" strokeWidth="0.7" />
                    <path d="M98.416 65.352 L99.56 63.408 L99.78 63.768 L98.68 65.64 Z" fill="#ffffff" opacity=".85" />
                    <path className={s.gl} d="M100 62.4 L102.2 66 L100 69.6 L97.8 66 Z" fill="url(#gemGlow)" />
                </g>
            </svg>

            {/* Glow circles behind the end gems, clipped to the inner plate */}
            <svg className={s.obglow} viewBox="0 0 200 76" aria-hidden="true">
                <defs>
                    <clipPath id={clip}>
                        <path transform="translate(0,12)" d={PLATE} />
                    </clipPath>
                </defs>
                <g clipPath={`url(#${clip})`}>
                    <circle className={s.obh} cx="28" cy="38" r="26" fill={`url(#${halo})`} />
                    <circle className={s.obh} cx="172" cy="38" r="26" fill={`url(#${halo})`} />
                </g>
            </svg>

            <span className={s.obt}>{label}</span>
        </a>
    );
}
