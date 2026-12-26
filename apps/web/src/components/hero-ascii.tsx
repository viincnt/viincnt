"use client";

import { useEffect, useRef } from "react";
import { BLACK_HOLE_CHARSET, createBlackHole, layout } from "./black-hole";

const CELL = 8;
const RAMP = ["#4a4d54", "#8a8e96", "#c6c9ce", "#f4f5f7"];

/** The black hole, drawn in characters on a 2D canvas. */
export function HeroAscii({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const hole = createBlackHole(7);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let tones = new Float32Array(0);
    let frame = 0;
    let last = 0;
    let visible = true;

    // Centred, so it sits right above the profile column.
    layout.stage = (c, r) => ({ cx: c / 2, cy: r * 0.5, R: Math.min(r * 0.23, c * 0.17) });
    // A click on the Endurance: tell the readout, which shows the spin rate.
    layout.onDock = () => window.dispatchEvent(new Event("abyssus:dock"));

    const draw = () => {
      hole.render(tones);
      ctx.clearRect(0, 0, cols * CELL, rows * CELL);
      for (let k = 0; k < tones.length; k++) {
        const tone = tones[k];
        const glyph = BLACK_HOLE_CHARSET[Math.round(tone * (BLACK_HOLE_CHARSET.length - 1))];
        if (glyph === " ") continue;
        ctx.fillStyle = RAMP[Math.min(RAMP.length - 1, Math.floor(tone * RAMP.length))];
        ctx.fillText(glyph, (k % cols) * CELL, Math.floor(k / cols) * CELL);
      }
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `700 10px ${getComputedStyle(canvas).fontFamily}`;
      ctx.textBaseline = "top";
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      tones = new Float32Array(cols * rows);
      hole.resize(cols, rows);
      hole.step(0.05);
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible || now - last < 33) return;
      hole.step(Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
    };

    const cell = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) / CELL, (e.clientY - r.top) / CELL] as const;
    };
    const move = (e: PointerEvent) => hole.move(...cell(e));
    const press = (e: PointerEvent) => hole.press(...cell(e));
    const leave = () => hole.leave();

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(canvas);
    if (!still) {
      frame = requestAnimationFrame(tick);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerdown", press);
      canvas.addEventListener("pointerleave", leave);
    }

    return () => {
      layout.stage = undefined;
      layout.onDock = undefined;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`font-mono ${className ?? ""}`} />;
}
