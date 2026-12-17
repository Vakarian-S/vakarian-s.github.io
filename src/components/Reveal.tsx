"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// rise: fade in and move up 14 px (cards, section titles).
// draw: grow from the centre (separators).
type RevealProps = { children: ReactNode; delay?: number; variant?: "rise" | "draw"; className?: string };

// Animates once, when the element first scrolls into view.
export default function Reveal({ children, delay = 0, variant = "rise", className = "" }: RevealProps) {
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
      { rootMargin: "0px 0px -40px 0px", threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${variant === "draw" ? "reveal-draw" : "reveal"} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
