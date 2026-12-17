// A row of small dark tag plates with scooped corners and a dark bronze edge.
export default function Tags({ items }: { items: string[] }) {
    return (
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
            {items.map((item) => (
                <li
                    key={item}
                    className="scoop edge-outline bg-black/55 px-3 py-1.5 text-[13px] leading-none font-semibold tracking-[0.08em] text-text-tag [--edge:#4a3a2a] [--scoop:5px]"
                >
                    {item}
                </li>
            ))}
        </ul>
    );
}
