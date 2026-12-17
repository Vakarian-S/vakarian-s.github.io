import Embers from "@/components/Embers";
import FramedPortrait from "@/components/FramedPortrait";
import OrnateButton from "@/components/ui/OrnateButton";
import Separator from "@/components/ui/Separator";
import { EMAIL } from "@/lib/links";

const heroContent = {
    blurb: "I build game engines, rendering code and gameplay systems in C++.",
    availability: "Available now · Based in Ontario · Willing to relocate",
    photo: { src: "/portrait/photo.webp", alt: "Sebastian Villarroel" },
};

// Phone: centred and stacked, portrait first, headline between two ornaments.
// Desktop: text left, portrait right.
export default function Hero() {
    return (
        <section className="relative mx-auto flex max-w-[1240px] flex-wrap items-center gap-6 px-6 pt-7 pb-28 text-center desk:gap-14 desk:pt-[72px] desk:text-left">
            <Embers />

            <div className="relative z-[1] flex min-w-0 flex-[999_1_540px] flex-col items-center gap-6 desk:items-stretch">
                <Separator variant="ornament" className="desk:hidden" />
                <h1 className="m-0 font-display text-[clamp(44px,5.4vw,76px)] leading-[1.02] font-extrabold text-text-heading [text-shadow:5px_5px_0_#000,6px_6px_0_rgba(0,0,0,0.6),10px_10px_18px_#000,0_0_30px_rgba(155,227,90,0.18)]">
                    {heroContent.blurb}
                </h1>
                <Separator variant="ornament" className="desk:hidden" />
                <div className="mt-3.5 flex flex-wrap justify-center gap-x-[18px] gap-y-[26px] desk:justify-start">
                    <OrnateButton href={`mailto:${EMAIL}`} label="Email me" />
                </div>
                <p className="m-0 text-[17px] text-text-small">{heroContent.availability}</p>
            </div>

            <div className="relative z-[1] order-first flex flex-[1_1_380px] justify-center desk:order-none">
                <FramedPortrait src={heroContent.photo.src} alt={heroContent.photo.alt} />
            </div>
        </section>
    );
}
