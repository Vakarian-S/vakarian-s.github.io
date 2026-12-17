import Link from "next/link";
import type { ReactNode } from "react";

type IconButtonProps = {
    href: string;
    label: string; // accessible name; also shown as text on desktop when showLabel is set
    icon: ReactNode;
    showLabel?: boolean;
    external?: boolean;
};

// Square iron button with scooped corners and a bronze edge. Hovering the link brightens the edge.
export default function IconButton({ href, label, icon, showLabel = false, external = false }: IconButtonProps) {
    const plate = (
        <span
            className={`scoop bronze-edge iron-plate inline-flex size-10 items-center justify-center gap-2 text-text transition-colors duration-150 group-hover:text-white desk:size-11 ${
                showLabel ? "[--scoop:9px] desk:w-auto desk:pr-[18px] desk:pl-[14px]" : "[--scoop:8px]"
            }`}
        >
            {icon}
            {showLabel ? (
                <span className="hidden text-[15px] font-bold uppercase tracking-[0.14em] desk:inline">{label}</span>
            ) : null}
        </span>
    );

    const className = "group inline-flex no-underline";

    return external ? (
        <a href={href} aria-label={label} target="_blank" rel="noreferrer" className={className}>
            {plate}
        </a>
    ) : (
        <Link href={href} aria-label={label} className={className}>
            {plate}
        </Link>
    );
}
