import Link from "next/link";

type GrimButtonProps = {
    href: string;
    children: string;
    small?: boolean;
    external?: boolean; // opens in a new tab; also use it for static files outside the Next routes
};

// Every clickable thing except the one ornate button: an iron plate with scooped corners,
// a bronze diamond before the label, and a bronze edge that brightens on hover.
export default function GrimButton({ href, children, small = false, external = false }: GrimButtonProps) {
    const plate = (
        <span
            className={`scoop bronze-edge iron-plate inline-flex box-border items-center gap-2.5 font-bold uppercase tracking-[0.14em] text-text transition-colors duration-150 group-hover:text-white group-focus-visible:text-white before:size-[7px] before:flex-none before:rotate-45 before:bg-bronze-line before:transition-[background-color,box-shadow] before:duration-150 before:content-[''] group-hover:before:bg-green group-hover:before:shadow-[0_0_8px_var(--green)] group-focus-visible:before:bg-green ${
                small ? "min-h-11 px-[18px] text-sm [--scoop:7px]" : "min-h-12 px-[26px] text-[15px] [--scoop:9px]"
            }`}
        >
            {children}
        </span>
    );

    const className = "group inline-flex no-underline";

    return external ? (
        <a href={href} target="_blank" rel="noreferrer" className={className}>
            {plate}
        </a>
    ) : (
        <Link href={href} className={className}>
            {plate}
        </Link>
    );
}
