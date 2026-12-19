import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, links, profile } from "../data/content";
import { useScrolled } from "../hooks/hooks";
import { Icon } from "./Icon";

export function Header({ active, theme, onToggleTheme, fx, onToggleFx, onOpenPalette }) {
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 960 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // A single pill slides between nav links instead of each link painting its own background.
  const navRef = useRef(null);
  const [pill, setPill] = useState(null);
  useLayoutEffect(() => {
    const measure = () => {
      const a = navRef.current?.querySelector("a.active");
      setPill(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  return (
    <>
      <header className={`site-header${scrolled || open ? " scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label={`${profile.name} — back to top`} onClick={() => setOpen(false)}>
            <span className="brand-mark">JC</span>
            <span>{profile.shortName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary" ref={navRef}>
            <span
              className={`nav-pill${pill ? " show" : ""}`}
              aria-hidden="true"
              style={pill ? { transform: `translateX(${pill.x}px)`, width: `${pill.w}px` } : undefined}
            />
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? "active" : undefined} aria-current={active === n.id ? "true" : undefined}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button className="palette-trigger" onClick={onOpenPalette} aria-label="Open command menu">
              <Icon name="search" />
              <span>Jump to…</span>
              <span className="kbd">{isMac ? "⌘K" : "Ctrl K"}</span>
            </button>
            <button
              className={`icon-btn fx-toggle${fx ? " on" : ""}`}
              onClick={onToggleFx}
              aria-pressed={fx}
              aria-label="Cursor effects"
              title={fx ? "Cursor effects: on" : "Cursor effects: off"}
            >
              <Icon name="pointer" />
            </button>
            <button className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <button
              className="icon-btn menu-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="bars">
                <span className="bar" />
                <span className="bar" />
                <span className="bar" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        {nav.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} className={`m-link${active === n.id ? " active" : ""}`} onClick={() => setOpen(false)}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            {n.label}
          </a>
        ))}
        <div className="m-foot">
          <a className="btn btn-sm" href={links.github} target="_blank" rel="noreferrer">
            <Icon name="github" /> GitHub
          </a>
          <a className="btn btn-sm" href={links.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" /> LinkedIn
          </a>
          <button
            className="btn btn-sm"
            onClick={() => {
              setOpen(false);
              onOpenPalette();
            }}
          >
            <Icon name="search" /> Search
          </button>
        </div>
      </div>
    </>
  );
}
