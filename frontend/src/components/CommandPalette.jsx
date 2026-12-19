import { useEffect, useMemo, useRef, useState } from "react";
import { featured, links, nav, profile, research } from "../data/content";
import { copyText, prefersReducedMotion } from "../hooks/hooks";
import { Icon } from "./Icon";

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
const open = (href) => window.open(href, "_blank", "noopener");

// Ranking: whole-query substring hits in the label beat hits in group/hint text;
// loose subsequence matching ("frnslns" → ForensicLens) is only a fallback.
function score(label, extra, q) {
  const l = label.toLowerCase();
  const at = l.indexOf(q);
  if (at === 0) return 100;
  if (at > 0) return /[\s\-:(]/.test(l[at - 1]) ? 80 : 60;
  if (extra.toLowerCase().includes(q)) return 40;
  return 0;
}
function subsequence(text, q) {
  let ti = 0;
  for (const ch of q.replace(/\s+/g, "")) {
    ti = text.toLowerCase().indexOf(ch, ti) + 1;
    if (!ti) return false;
  }
  return true;
}

export function CommandPalette({ isOpen, onClose, onToggleTheme, fx, onToggleFx, onOpenTerminal, toast }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocus = useRef(null);

  const items = useMemo(
    () => [
      ...nav.map((n) => ({ group: "Go to", icon: "hash", label: n.label, run: () => scrollTo(n.id) })),
      ...featured.map((f) => ({ group: "Projects", icon: "code", label: f.title, hint: f.kicker?.replace(/^\W+/, ""), keywords: `${f.id} ${f.stack.join(" ")}`, run: () => scrollTo(`work-${f.id}`) })),
      ...research.map((r, i) => ({ group: "Research", icon: "book", label: `Paper ${i + 1}: ${r.title}`, hint: r.date, run: () => open(r.links[0].href) })),
      { group: "Links", icon: "github", label: "GitHub", hint: "John-C7", run: () => open(links.github) },
      { group: "Links", icon: "linkedin", label: "LinkedIn", hint: "john-charles-jt", run: () => open(links.linkedin) },
      { group: "Links", icon: "leetcode", label: "LeetCode", run: () => open(links.leetcode) },
      { group: "Links", icon: "kaggle", label: "Kaggle", run: () => open(links.kaggle) },
      ...(profile.resumeUrl ? [{ group: "Links", icon: "download", label: "Download résumé", run: () => open(profile.resumeUrl) }] : []),
      {
        group: "Actions",
        icon: "copy",
        label: "Copy email address",
        hint: profile.email,
        run: async () => (await copyText(profile.email)) && toast("Email copied to clipboard"),
      },
      { group: "Actions", icon: "mail", label: "Send an email", run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: "Actions", icon: "sun", label: "Toggle light / dark theme", run: onToggleTheme },
      { group: "Actions", icon: "terminal", label: "Open terminal", hint: "`", keywords: "shell console chat", run: onOpenTerminal },
      { group: "Actions", icon: "pointer", label: `Turn cursor effects ${fx ? "off" : "on"}`, keywords: "fx animation motion", run: onToggleFx },
      { group: "Actions", icon: "arrowUp", label: "Back to top", run: () => scrollTo("top") },
    ],
    [onToggleTheme, onToggleFx, onOpenTerminal, fx, toast]
  );

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return items;
    const ranked = items
      .map((it) => ({ it, s: score(it.label, `${it.group} ${it.hint || ""} ${it.keywords || ""}`, query) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.it);
    return ranked.length ? ranked : items.filter((it) => subsequence(it.label, query));
  }, [items, q]);

  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement;
    setQ("");
    setSel(0);
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.classList.remove("no-scroll");
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => setSel(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  if (!isOpen) return null;

  const choose = (it) => {
    onClose();
    // Let the palette unmount (and body scroll unlock) before scrolling.
    requestAnimationFrame(() => it.run());
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[sel]) choose(results[sel]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  let lastGroup = "";
  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onKeyDown}>
        <div className="palette-input">
          <Icon name="search" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sections, projects, links…"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[sel] ? `pal-${sel}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <button className="kbd" onClick={onClose} aria-label="Close">
            esc
          </button>
        </div>
        <div className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <div className="palette-empty">No results for “{q}”</div>}
          {results.map((it, i) => {
            const header = it.group !== lastGroup ? it.group : null;
            lastGroup = it.group;
            return (
              <div key={`${it.group}-${it.label}`}>
                {header && (
                  <div className="palette-group" role="presentation">
                    {header}
                  </div>
                )}
                <button
                  id={`pal-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  className="palette-item"
                  onMouseMove={() => sel !== i && setSel(i)}
                  onClick={() => choose(it)}
                  tabIndex={-1}
                >
                  <Icon name={it.icon} />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.label}</span>
                  {it.hint && <span className="hint">{it.hint}</span>}
                </button>
              </div>
            );
          })}
        </div>
        <div className="palette-foot" aria-hidden="true">
          <span>
            <span className="kbd">↑</span>
            <span className="kbd">↓</span> navigate
          </span>
          <span>
            <span className="kbd">↵</span> open
          </span>
          <span>
            <span className="kbd">esc</span> close
          </span>
        </div>
      </div>
    </div>
  );
}
