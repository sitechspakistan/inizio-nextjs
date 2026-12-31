"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { isNewYear, NEW_YEAR } from "@/lib/newYear";

const noop = () => () => {};
const useNewYear = () => useSyncExternalStore(noop, isNewYear, () => false);

/** Second half of the top bar: a greeting during the season, the usual text after it. */
export function TopbarNote({ children }) {
  return useNewYear() ? <strong className="iz-ny-note">Happy New Year {NEW_YEAR}!</strong> : children;
}

const SNOW = ["#FFFFFF", "#BFE0F2", "#8FC6E4"]; // the blue ones are what you see on white sections
const SPARKS = ["#F2B632", "#14C3CC", "#FF8A5C", "#8E9BFF"];
const QUIET = ["/place-an-order", "/subscription/checkout"]; // snow only, so nothing flashes while people fill in forms
const rand = (a, b) => a + Math.random() * (b - a);

/** Snow and an occasional soft firework over every page. Clicks pass straight through it. */
export default function NewYear() {
  const on = useNewYear();
  const quiet = QUIET.includes(usePathname());
  const ref = useRef(null);
  const quietRef = useRef(quiet);

  useEffect(() => {
    quietRef.current = quiet;
  }, [quiet]);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("iz-newyear"); // gold accents, in redesign.css
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w, h, frame, last, flakes = [], sparks = [], nextBurst = 1.5;

    const flake = (y) => ({ x: rand(0, w), y, r: rand(1.4, 4.4), v: rand(22, 58), sway: rand(8, 26), p: rand(0, 6.3), a: rand(0.45, 0.9), c: SNOW[Math.floor(rand(0, SNOW.length))] });

    function resize() {
      if (w === window.innerWidth && h === window.innerHeight) return;
      const widthChanged = w !== window.innerWidth; // phones change height while scrolling
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (widthChanged) flakes = Array.from({ length: Math.min(150, Math.max(45, Math.round(w / 9))) }, () => flake(rand(0, h)));
    }

    function burst() {
      // Near the sides on wide screens, away from the text.
      const x = w > 900 ? (Math.random() < 0.5 ? rand(0.04, 0.2) : rand(0.8, 0.96)) * w : rand(0.12, 0.88) * w;
      const y = rand(0.16, 0.42) * h;
      const color = SPARKS[Math.floor(rand(0, SPARKS.length))];
      const second = SPARKS[Math.floor(rand(0, SPARKS.length))];
      const speed = w > 900 ? 175 : 115;
      for (let i = 0; i < 48; i++) {
        const inner = i % 3 === 0; // a smaller ring inside the big one
        const angle = (i / 48) * Math.PI * 2;
        const s = speed * (inner ? rand(0.4, 0.55) : rand(0.85, 1));
        sparks.push({ x, y, vx: Math.cos(angle) * s, vy: Math.sin(angle) * s, age: 0, life: rand(1.4, 2.1), color: inner ? second : color });
      }
    }

    function draw(now) {
      const dt = Math.min((now - (last ?? now)) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        f.y += f.v * dt;
        f.p += dt;
        if (f.y > h + 5) Object.assign(f, flake(-5));
        ctx.globalAlpha = f.a;
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(f.p) * f.sway, f.y, f.r, 0, 6.3);
        ctx.fill();
      }

      nextBurst -= dt;
      if (nextBurst <= 0) {
        if (!quietRef.current) burst();
        nextBurst = rand(4, 7);
      }
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      sparks = sparks.filter((s) => (s.age += dt) < s.life);
      for (const s of sparks) {
        s.vx *= 1 - 1.3 * dt;
        s.vy = s.vy * (1 - 1.3 * dt) + 26 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = 0.75 * (1 - s.age / s.life);
        ctx.strokeStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.2, s.y - s.vy * 0.2);
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    }

    // Browsers pause this by themselves in hidden tabs. People who ask for less motion get the gold look only.
    function start() {
      cancelAnimationFrame(frame);
      last = undefined;
      ctx.clearRect(0, 0, w, h);
      if (!still.matches) frame = requestAnimationFrame(draw);
    }

    resize();
    start();
    window.addEventListener("resize", resize);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      still.removeEventListener("change", start);
      root.classList.remove("iz-newyear");
    };
  }, [on]);

  return on ? <canvas ref={ref} className="iz-ny-canvas" aria-hidden="true" /> : null;
}
