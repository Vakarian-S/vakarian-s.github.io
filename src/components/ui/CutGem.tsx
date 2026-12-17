import s from "./CutGem.module.css";

const OUTLINE = "M27 3 L51 37.5 L27 72 L3 37.5 Z";

// Pulsing cut emerald: four facets, a glint, a glow layer (url(#gemGlow) from SvgDefs) and a halo.
// It stretches to fill its box, so the parent sets the size and position.
export default function CutGem() {
    return (
        <span className={s.gem} aria-hidden="true">
            <span className={s.halo} />
            <svg className={s.facets} viewBox="0 0 54 75" preserveAspectRatio="none">
                <path d="M3 37.5 L27 3 L27 37.5 Z" fill="#5fd07a" />
                <path d="M27 3 L51 37.5 L27 37.5 Z" fill="#3a9e52" />
                <path d="M3 37.5 L27 37.5 L27 72 Z" fill="#2a7a42" />
                <path d="M27 37.5 L51 37.5 L27 72 Z" fill="#164a2a" />
                <path d="M27 16 L39 37.5 L27 59 L15 37.5 Z" fill="#ffffff" opacity=".08" />
                <path d={OUTLINE} fill="none" stroke="#0b1f12" strokeWidth="1.4" />
                <path d="M8 33 L22 12 L24 14 L11 34 Z" fill="#ffffff" opacity=".85" />
            </svg>
            {/* The glow sits in its own SVG, so the pulse fades the whole layer instead of repainting a path */}
            <svg className={s.glow} viewBox="0 0 54 75" preserveAspectRatio="none">
                <path d={OUTLINE} fill="url(#gemGlow)" />
            </svg>
        </span>
    );
}
