import { useCallback, useEffect, useState } from "react";
import { prefersReducedMotion } from "./hooks";

const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Cursor-effects preference. On by default; the choice is remembered.
 * Visitors who ask the OS for reduced motion start with it off.
 */
export function useFxPreference() {
  const [fx, setFx] = useState(() => {
    try {
      const saved = localStorage.getItem("fx");
      if (saved === "on" || saved === "off") return saved === "on";
    } catch {}
    return !prefersReducedMotion();
  });
  useEffect(() => {
    document.documentElement.classList.toggle("fx", fx);
  }, [fx]);
  const toggle = useCallback(() => {
    setFx((on) => {
      try {
        localStorage.setItem("fx", on ? "off" : "on");
      } catch {}
      return !on;
    });
  }, []);
  return [fx, toggle];
}

const INTERACTIVE = "a, button, [role='tab'], [role='option'], summary, label";
const TEXT_ENTRY = "input, textarea, [contenteditable='true']";
const MAGNETIC = ".btn, .icon-btn, .brand-mark";
const TILT = ".tilt";

const TRAIL_MS = 420; // how long a point of the comet tail lives
const MAX_SPARKS = 70;

/** "#8b6cff" | "rgb(…)" → [r, g, b] */
function rgb(color) {
  const c = color.trim();
  if (c.startsWith("#")) {
    const h = c.length === 4 ? [...c.slice(1)].map((x) => x + x).join("") : c.slice(1, 7);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  const m = c.match(/\d+(\.\d+)?/g);
  return m ? m.slice(0, 3).map(Number) : [139, 108, 255];
}

/**
 * All pointer-driven effects share one passive pointermove listener and one rAF loop:
 *  - a comet: glowing head, a tapered gradient tail drawn on a canvas, and sparks shed at speed
 *  - a ring that blooms over interactive elements
 *  - hero glow and "lit" grid that follow the pointer
 *  - magnetic buttons (CSS `translate`, so it composes with hover transforms)
 *  - 3D tilt on cards (CSS `rotate` about an axis, so it composes with scroll-reveal)
 * Fine pointers only. The loop sleeps when nothing is moving, and everything is torn down
 * and reset when `enabled` flips off.
 */
export function useCursorFx(enabled) {
  useEffect(() => {
    if (!enabled || !finePointer()) return;

    const root = document.documentElement;
    const canvas = document.createElement("canvas");
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    canvas.className = "cursor-trail";
    ring.className = "cursor-ring";
    dot.className = "cursor-dot";
    for (const el of [canvas, ring, dot]) el.setAttribute("aria-hidden", "true");
    document.body.append(canvas, ring, dot);
    const ctx = canvas.getContext("2d");

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
    };
    resize();

    // Theme colours are re-read whenever the loop wakes, so a theme switch is picked up.
    let colA = [139, 108, 255];
    let colB = [34, 211, 238];
    let light = false;
    const readTheme = () => {
      const cs = getComputedStyle(root);
      colA = rgb(cs.getPropertyValue("--accent"));
      colB = rgb(cs.getPropertyValue("--accent-2"));
      light = cs.colorScheme === "light";
    };

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    const trail = []; // {x, y, t}
    const sparks = []; // {x, y, vx, vy, t, life, r}
    let last = null;
    let raf = 0;
    let magnet = null;
    let tilted = null;
    let hero = document.querySelector(".hero");

    const resetMagnet = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const resetTilt = () => {
      if (tilted) {
        tilted.style.rotate = "";
        tilted.classList.remove("tilting");
      }
      tilted = null;
    };

    const mix = (k, a) => {
      const c = colA.map((v, i) => Math.round(v + (colB[i] - v) * k));
      return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    };

    const draw = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      // Butt caps: round caps overlap between segments and show up as bright beads under "lighter".
      ctx.lineCap = "butt";

      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();
      // Tail: segments get thinner, fainter and shift accent → accent-2 towards the end.
      // Each segment is drawn twice: a wide soft glow, then a bright core.
      const n = trail.length;
      for (let i = 1; i < n; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        const life = 1 - (now - b.t) / TRAIL_MS; // 1 at the head, 0 at the tip
        const k = i / n;
        const w = 1 + 7 * life * k;
        const tail = 1 - life;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = mix(tail, 0.16 * life);
        ctx.lineWidth = w * 3;
        ctx.stroke();
        ctx.strokeStyle = mix(tail, (light ? 0.75 : 0.9) * life * k);
        ctx.lineWidth = w;
        ctx.stroke();
      }

      // Sparks: drift, slow down and fade.
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const age = (now - s.t) / s.life;
        if (age >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy = s.vy * 0.94 + 0.02;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (1 - age), 0, Math.PI * 2);
        ctx.fillStyle = mix(s.k, (1 - age) * 0.9);
        ctx.fill();
      }

      // Head glow
      if (n) {
        const h = trail[n - 1];
        const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 18);
        g.addColorStop(0, mix(0, light ? 0.35 : 0.5));
        g.addColorStop(1, mix(0, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now) => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      draw(now);
      const settling = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3;
      raf = settling || trail.length || sparks.length ? requestAnimationFrame(frame) : 0;
      if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    const wake = () => {
      if (raf) return;
      readTheme();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const now = performance.now();
      target.x = e.clientX;
      target.y = e.clientY;

      // Use coalesced events so fast flicks still give a smooth tail.
      const pts = e.getCoalescedEvents?.() || [];
      for (const c of pts.length ? pts : [e]) trail.push({ x: c.clientX, y: c.clientY, t: now });
      if (trail.length > 80) trail.splice(0, trail.length - 80);

      if (last) {
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        const speed = Math.hypot(dx, dy) / Math.max(1, now - last.t); // px per ms
        const count = speed > 0.6 ? Math.min(3, Math.floor(speed)) : 0;
        for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
          const ang = Math.atan2(-dy, -dx) + (Math.random() - 0.5) * 1.6;
          const v = 0.6 + Math.random() * 1.6;
          sparks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(ang) * v,
            vy: Math.sin(ang) * v,
            t: now,
            life: 380 + Math.random() * 420,
            r: 0.8 + Math.random() * 1.8,
            k: Math.random(),
          });
        }
      }
      last = { x: e.clientX, y: e.clientY, t: now };
      wake();
      root.classList.add("cursor-in");

      const el = e.target instanceof Element ? e.target : null;
      const typing = el?.closest(TEXT_ENTRY);
      ring.classList.toggle("text", !!typing);
      ring.classList.toggle("hover", !typing && !!el?.closest(INTERACTIVE));

      // Hero glow / lit grid
      if (!hero?.isConnected) hero = document.querySelector(".hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (e.clientY < r.bottom) {
          hero.style.setProperty("--hx", `${e.clientX - r.left}px`);
          hero.style.setProperty("--hy", `${e.clientY - r.top}px`);
        }
      }

      // Magnetic buttons
      const m = el?.closest(MAGNETIC);
      if (m !== magnet) resetMagnet();
      if (m) {
        const r = m.getBoundingClientRect();
        const pull = m.classList.contains("btn") ? 0.18 : 0.28;
        const dx = (e.clientX - (r.left + r.width / 2)) * pull;
        const dy = (e.clientY - (r.top + r.height / 2)) * pull;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
        magnet = m;
      }

      // Card tilt: rotate about the axis perpendicular to the pointer offset.
      const t = el?.closest(TILT);
      if (t !== tilted) resetTilt();
      if (t) {
        const r = t.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        const max = r.width > 640 ? 1.6 : 5;
        const angle = Math.min(1, Math.hypot(nx, ny)) * max;
        t.classList.add("tilting");
        t.style.rotate = `${(-ny).toFixed(3)} ${nx.toFixed(3)} 0 ${angle.toFixed(2)}deg`;
        tilted = t;
      }
    };

    // Click: a small burst of sparks.
    const onDown = (e) => {
      ring.classList.add("down");
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const now = performance.now();
      for (let i = 0; i < 14 && sparks.length < MAX_SPARKS; i++) {
        const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
        const v = 1.4 + Math.random() * 1.8;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, t: now, life: 450 + Math.random() * 300, r: 1 + Math.random() * 1.6, k: Math.random() });
      }
      wake();
    };
    const onLeave = () => {
      root.classList.remove("cursor-in");
      last = null;
      resetMagnet();
      resetTilt();
    };
    const onUp = () => ring.classList.remove("down");
    const onOut = (e) => !e.relatedTarget && onLeave();

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", resize);
      onLeave();
      canvas.remove();
      ring.remove();
      dot.remove();
    };
  }, [enabled]);
}
