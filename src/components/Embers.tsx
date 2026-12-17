"use client";

import { useEffect, useRef } from "react";

type Ember = { x: number; y: number; r: number; vy: number; vx: number; ph: number; c: string; a: number };

const COUNT = 18;
const COLOURS = ["155,227,90", "226,195,156", "176,138,98"]; // green, light bronze, bronze

// Small glowing particles that rise through the parent element.
// The parent must be positioned. Never runs under reduced motion; pauses off screen and while scrolling.
export default function Embers() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const host = canvas?.parentElement;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !host || !ctx) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let w = 0;
        let h = 0;
        let running = false;
        let raf = 0;

        const size = () => {
            const rect = host.getBoundingClientRect();
            const ratio = Math.min(devicePixelRatio || 1, 2);
            w = rect.width;
            h = rect.height;
            canvas.width = w * ratio;
            canvas.height = h * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const spawn = (p: Ember, anywhere: boolean): Ember => {
            p.x = Math.random() * w;
            p.y = anywhere ? Math.random() * h : h + 10;
            p.r = 0.8 + Math.random() * 1.8;
            p.vy = 0.18 + Math.random() * 0.35;
            p.vx = (Math.random() - 0.5) * 0.15;
            p.ph = Math.random() * 6.28;
            p.c = COLOURS[Math.random() < 0.45 ? 0 : Math.random() < 0.5 ? 1 : 2];
            p.a = 0.25 + Math.random() * 0.5;
            return p;
        };

        const step = () => {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);
            for (const p of embers) {
                p.y -= p.vy;
                p.ph += 0.03;
                p.x += p.vx + Math.sin(p.ph) * 0.25;
                if (p.y < -10) spawn(p, false);
                const life = Math.min(1, (p.y / h) * 1.4); // fade out near the top
                const alpha = p.a * life * (0.7 + 0.3 * Math.sin(p.ph * 3));
                ctx.beginPath();
                ctx.fillStyle = `rgba(${p.c},${alpha.toFixed(3)})`;
                ctx.shadowColor = `rgba(${p.c},.9)`;
                ctx.shadowBlur = 8;
                ctx.arc(p.x, p.y, p.r, 0, 6.283);
                ctx.fill();
            }
            raf = requestAnimationFrame(step);
        };

        const start = () => {
            if (running) return;
            running = true;
            raf = requestAnimationFrame(step);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };

        size();
        const embers = Array.from({ length: COUNT }, () => spawn({} as Ember, true));

        const resize = new ResizeObserver(size);
        resize.observe(host);

        // Draw only while the hero is on screen and the page is not scrolling,
        // so the canvas never competes with scrolling for frame time.
        let onScreen = false;
        let scrollTimer = 0;
        const visible = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            if (onScreen && !scrollTimer) start();
            else stop();
        });
        visible.observe(host);

        const onScroll = () => {
            stop();
            clearTimeout(scrollTimer);
            scrollTimer = window.setTimeout(() => {
                scrollTimer = 0;
                if (onScreen) start();
            }, 150);
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            stop();
            clearTimeout(scrollTimer);
            window.removeEventListener("scroll", onScroll);
            resize.disconnect();
            visible.disconnect();
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full motion-reduce:hidden" />;
}
