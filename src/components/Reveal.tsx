"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// delayFromMd: apply the delay only at 900px and up (the MUI md breakpoint),
// where the cards sit side by side. When stacked, each card enters alone.
type RevealProps = { children: ReactNode; delay?: number; delayFromMd?: boolean; className?: string };

export default function Reveal({ children, delay = 0, delayFromMd = false, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.revealed = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ [delayFromMd ? "--reveal-delay-md" : "--reveal-delay"]: `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
