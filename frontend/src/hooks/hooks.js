import { useCallback, useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One shared IntersectionObserver reveals every `.reveal` element once.
 * Uses a MutationObserver so elements rendered later (filters, tabs) are picked up too.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    const observe = (root) =>
      root.querySelectorAll?.(".reveal:not(.in)").forEach((el) => io.observe(el));
    observe(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          if (n.matches(".reveal:not(.in)")) io.observe(n);
          observe(n);
        });
    });
    mo.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/** Tracks which section is currently under the header, for nav highlighting. */
export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const visible = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best = "";
        let bestRatio = 0;
        for (const id of ids) {
          const r = visible.get(id) || 0;
          if (r > bestRatio) {
            best = id;
            bestRatio = r;
          }
        }
        setActive(best);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Boolean flag that flips once the page has scrolled past `offset` px (rAF-throttled, passive). */
export function useScrolled(offset = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const read = () => {
      ticking = false;
      setScrolled(window.scrollY > offset);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(read);
      }
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

const systemTheme = () =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || systemTheme());
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      const apply = () => {
        document.documentElement.dataset.theme = next;
      };
      // View Transitions give a smooth cross-fade where supported.
      if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(apply);
      else apply();
      try {
        localStorage.setItem("theme", next);
      } catch {}
      return next;
    });
  }, []);
  return [theme, toggle];
}

/** Small transient message (copy confirmations etc.). */
export function useToast() {
  const [msg, setMsg] = useState("");
  const timer = useRef();
  const show = useCallback((text) => {
    setMsg(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), 2200);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  return [msg, show];
}

/**
 * Pointer-follow spotlight for `.spot` cards — one delegated listener, fine pointers only.
 * The paint lives in CSS behind `html.fx`, so the listener follows the same preference:
 * with cursor effects off there is nothing to draw, and nothing to measure.
 */
export function useSpotlight(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, [enabled]);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    ta.remove();
    return ok;
  }
}
