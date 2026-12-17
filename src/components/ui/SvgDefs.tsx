// Shared SVG gradients, rendered once in the root layout.
// The portrait gem and the "Email me" button gems fill their glow layer with url(#gemGlow).
export default function SvgDefs() {
    return (
        <svg width="0" height="0" aria-hidden="true" className="absolute">
            <defs>
                <radialGradient id="gemGlow" cx="45%" cy="40%" r="65%">
                    <stop offset="0" stopColor="#f4ffe8" stopOpacity=".95" />
                    <stop offset=".45" stopColor="#9be35a" stopOpacity=".7" />
                    <stop offset="1" stopColor="#9be35a" stopOpacity="0" />
                </radialGradient>
            </defs>
        </svg>
    );
}
