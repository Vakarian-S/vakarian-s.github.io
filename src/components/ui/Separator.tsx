type SeparatorProps = {
    variant?: "line" | "ornament";
    className?: string;
};

const LINE =
    "bg-[linear-gradient(90deg,transparent,var(--bronze-dark)_25%,var(--bronze-bright)_50%,var(--bronze-dark)_75%,transparent)] shadow-[0_1px_0_rgba(0,0,0,0.9)]";

// Bronze divider. "line" sits between sections; "ornament" adds a diamond with curls on top.
export default function Separator({ variant = "line", className = "" }: SeparatorProps) {
    if (variant === "line") {
        return <div aria-hidden="true" className={`mx-auto h-0.5 w-[min(720px,80%)] ${LINE} ${className}`} />;
    }

    return (
        <div
            aria-hidden="true"
            className={`relative mx-auto flex h-[18px] w-full items-center justify-center before:absolute before:inset-x-0 before:top-2 before:h-0.5 before:bg-[linear-gradient(90deg,transparent,var(--bronze-dark)_20%,var(--bronze-line)_42%,var(--bronze-line)_58%,var(--bronze-dark)_80%,transparent)] before:content-[''] ${className}`}
        >
            <svg width="64" height="18" viewBox="0 0 64 18" aria-hidden="true" className="relative flex-none">
                <g fill="none" stroke="#a8835a" strokeWidth="2" strokeLinecap="round">
                    <path d="M17 9 Q24 9 26 4" />
                    <path d="M47 9 Q40 9 38 4" />
                    <path d="M20 9 Q25 14 28 11" />
                    <path d="M44 9 Q39 14 36 11" />
                </g>
                <path d="M32 2 L37 9 L32 16 L27 9 Z" fill="#a8835a" />
                <path d="M32 6 L34.5 9 L32 12 L29.5 9 Z" fill="#e2c39c" />
            </svg>
        </div>
    );
}
