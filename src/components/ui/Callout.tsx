// One plate directly under a project title: status in green, awards in light bronze.
export default function Callout({ text, tone }: { text: string; tone: "status" | "award" }) {
    return (
        <p
            className={`m-0 inline-flex flex-wrap gap-x-3 gap-y-1 self-start border border-bronze-dark bg-black/35 px-3.5 py-[9px] text-sm font-bold tracking-[0.12em] uppercase shadow-[0_0_0_1px_#000,inset_0_0_0_1px_#000] ${
                tone === "status" ? "text-green" : "text-bronze-light"
            }`}
        >
            {text}
        </p>
    );
}
