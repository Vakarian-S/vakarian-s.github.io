import { Button, Container } from "@mui/material";
import Image from "next/image";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import CornerFrame from "@/components/CornerFrame";

const heroContent = {
    name: "Sebastian Villarroel",
    blurb: "I build game engines, rendering code and gameplay systems in C++.",
    availability: "Available now.",
    invitation: "Let's build something together.",
    location: "Based in Ontario · Willing to relocate",
    email: "sebastian.gvg94@gmail.com",
    headshot: { src: "/headshot.png", alt: "Portrait of Sebastian Villarroel" },
};

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-dot-grid-navy" />
            <Container maxWidth="xl" className="relative py-16 md:py-24">
                <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-12 lg:gap-16">
                    <div className="flex flex-col gap-8 max-w-3xl md:flex-1">
                        <h1 className="animate-fade-up motion-safe:animate-delay-0 text-4xl sm:text-5xl lg:text-6xl font-light text-brand-900 leading-[1.1]">
                            {heroContent.blurb}
                        </h1>
                        <div className="animate-fade-up motion-safe:animate-delay-160 flex flex-wrap items-center gap-x-5 gap-y-3">
                            <Button
                                href={`mailto:${heroContent.email}`}
                                variant="contained"
                                startIcon={<MailOutlineIcon />}
                                className="min-h-11"
                            >
                                Email me
                            </Button>
                            <p className="flex items-center gap-3 text-brand-900/80">
                                <span aria-hidden="true" className="relative flex size-2 shrink-0">
                                    <span className="absolute inline-flex size-full rounded-full bg-gold-600/60 motion-safe:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                                    <span className="relative inline-flex size-2 rounded-full bg-gold-600" />
                                </span>
                                <span>
                                    <span className="font-medium text-brand-900">{heroContent.availability}</span>{" "}
                                    {heroContent.invitation}
                                </span>
                            </p>
                        </div>
                    </div>
                    <div className="group relative order-first md:order-last shrink-0 w-40 md:w-56 lg:w-72 m-2.5 lg:mr-16 animate-fade-up motion-safe:animate-delay-80">
                        <CornerFrame tone="light">
                            <div className="relative aspect-[4/5] overflow-hidden rounded bg-brand-100 shadow-2xl">
                                <Image
                                    src={heroContent.headshot.src}
                                    alt={heroContent.headshot.alt}
                                    fill
                                    preload
                                    sizes="(min-width: 1024px) 288px, (min-width: 768px) 224px, 160px"
                                    className="object-cover"
                                />
                            </div>
                        </CornerFrame>
                        <div className="mt-5 flex flex-col gap-0.5">
                            <p className="font-medium text-brand-900">{heroContent.name}</p>
                            <p className="text-sm text-brand-900/70">{heroContent.location}</p>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
