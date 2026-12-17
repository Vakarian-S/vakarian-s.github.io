import { Fragment } from "react";
import { EMAIL, GITHUB_HREF, LINKEDIN_HREF, RESUME_HREF } from "@/lib/links";

const links = [
    { label: EMAIL, href: `mailto:${EMAIL}`, email: true },
    { label: "GitHub", href: GITHUB_HREF },
    { label: "LinkedIn", href: LINKEDIN_HREF },
    { label: "Resume", href: RESUME_HREF },
];

const linkBase =
    "inline-flex min-h-11 items-center font-bold text-bronze-light no-underline transition-[color,text-shadow] duration-150 " +
    "hover:text-green hover:[text-shadow:0_0_10px_rgba(155,227,90,0.7),0_0_2px_#000]";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer>
            <div className="stone-bar flex flex-col items-center gap-1 px-4 py-7 text-center text-[15px] font-semibold tracking-[0.08em] text-text-small desk:flex-row desk:flex-wrap desk:justify-center desk:gap-x-[22px] desk:gap-y-2 desk:px-6">
                {links.map((link, index) => (
                    <Fragment key={link.label}>
                        {index > 0 ? (
                            <span aria-hidden="true" className="hidden size-1.5 shrink-0 rotate-45 bg-bronze-line shadow-[0_0_0_1px_#000] desk:block" />
                        ) : null}
                        <a
                            href={link.href}
                            {...(link.email ? {} : { target: "_blank", rel: "noreferrer" })}
                            className={`${linkBase} ${
                                link.email ? "text-[15px] tracking-[0.05em]" : "text-sm uppercase tracking-[0.16em]"
                            }`}
                        >
                            {link.label}
                        </a>
                    </Fragment>
                ))}
                <span className="mt-3 text-[13px] font-medium tracking-[0.1em] text-text-tag desk:mt-1 desk:basis-full">
                    © {year} Sebastian Villarroel
                </span>
            </div>
        </footer>
    );
}
