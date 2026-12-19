import { useEffect, useRef, useState } from "react";
import { COMMANDS } from "../hooks/terminal";
import { Icon } from "./Icon";

const SUGGESTIONS = ["help", "about", "projects", "education", "download"];

/**
 * A view onto the shared terminal session. Fixed height like a real terminal window:
 * output scrolls inside it and stays pinned to the bottom unless the visitor scrolls up.
 *  - variant "hero": the card in the hero
 *  - variant "panel": the floating side panel (adds a welcome line, suggestion chips, close button)
 */
export function Terminal({ session, variant = "hero", active = true, onClose, onNavigate }) {
  const { lines, typing, done, run, history } = session;
  const [input, setInput] = useState("");
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const stick = useRef(true); // pinned to the bottom?
  const recall = useRef(-1); // position while browsing history with ↑/↓
  const panel = variant === "panel";
  const inputId = `term-input-${variant}`;

  // Keep the newest output in view, unless the visitor has scrolled up to read.
  useEffect(() => {
    const el = bodyRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [lines, typing, done]);

  // The panel opens scrolled to the latest output, with the prompt focused.
  useEffect(() => {
    if (!panel || !active) return;
    stick.current = true;
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 260);
    return () => clearTimeout(t);
  }, [panel, active]);

  const onScroll = () => {
    const el = bodyRef.current;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 32;
  };

  const exec = (cmd) => {
    stick.current = true;
    recall.current = -1;
    const navigated = run(cmd);
    if (navigated) onNavigate?.();
  };

  const onKeyDown = (e) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      recall.current = recall.current < 0 ? h.length - 1 : Math.max(0, recall.current - 1);
      setInput(h[recall.current]);
    } else if (e.key === "ArrowDown" && recall.current >= 0) {
      e.preventDefault();
      recall.current = recall.current + 1;
      if (recall.current >= h.length) {
        recall.current = -1;
        setInput("");
      } else setInput(h[recall.current]);
    } else if (e.key === "Tab" && input.trim()) {
      // Tab completes to the longest common prefix of the matching commands.
      const q = input.trimStart().toLowerCase();
      const hits = COMMANDS.filter((c) => c.startsWith(q));
      if (!hits.length) return;
      e.preventDefault();
      let common = hits[0];
      for (const c of hits) while (!c.startsWith(common)) common = common.slice(0, -1);
      setInput(hits.length === 1 ? `${common} ` : common);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      exec("clear");
    }
  };

  return (
    <div
      className={`terminal${panel ? " terminal-panel" : ""}`}
      onClick={(e) => done && !e.target.closest("button, a") && inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="term-bar">
        {panel ? (
          <button className="term-close" onClick={onClose} aria-label="Close terminal">
            <Icon name="close" />
          </button>
        ) : (
          <i aria-hidden="true" />
        )}
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <span aria-hidden="true">~/john-charles — zsh{panel ? " — 80×24" : ""}</span>
      </div>
      <div className="term-body" ref={bodyRef} onScroll={onScroll} aria-live={active ? "polite" : "off"}>
        {panel && (
          <div className="term-line term-welcome">
            <span className="o">Last login: same session as the terminal up top. Your history is below.</span>
          </div>
        )}
        {lines.map((l, i) =>
          l.cmd ? (
            <div className="term-line" key={i}>
              <span className="p">❯ </span>
              <span className="c">{l.cmd}</span>
            </div>
          ) : (
            <div className="term-line" key={i}>
              {l.out.map(([cls, text], j) => (
                <span className={cls} key={j}>
                  {text}
                </span>
              ))}
            </div>
          )
        )}
        {!done && (
          <div className="term-line">
            <span className="p">❯ </span>
            <span className="c">{typing}</span>
            <span className="caret" />
          </div>
        )}
        {done && (
          <form
            className="term-line term-form"
            onSubmit={(e) => {
              e.preventDefault();
              exec(input);
              setInput("");
            }}
          >
            <label htmlFor={inputId} className="p">
              ❯&nbsp;
            </label>
            <input
              id={inputId}
              ref={inputRef}
              value={input}
              onChange={(e) => {
                recall.current = -1;
                setInput(e.target.value);
              }}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              enterKeyHint="send"
              aria-label="Terminal command — type help"
              placeholder="type help"
              className="term-input"
            />
          </form>
        )}
      </div>
      {panel && (
        <div className="term-chips" role="group" aria-label="Suggested commands">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className="term-chip"
              disabled={!done}
              onClick={() => {
                exec(s);
                inputRef.current?.focus({ preventScroll: true });
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Floating launcher + side panel holding the shared terminal. */
export function TerminalDock({ session, open, onOpen, onClose }) {
  const panelRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // `inert` may already have dropped focus to <body>, so restore in that case too.
      const a = document.activeElement;
      if (!a || a === document.body || panelRef.current?.contains(a)) lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  // On narrow screens the panel covers the page, so get out of the way after jumping to a section.
  const onNavigate = () => window.matchMedia("(max-width: 720px)").matches && onClose();

  return (
    <>
      <button
        className={`term-fab${open ? " open" : ""}`}
        onClick={open ? onClose : onOpen}
        aria-label={open ? "Close terminal" : "Open terminal"}
        aria-expanded={open}
        aria-controls="term-dock"
        title="Terminal"
      >
        <Icon name={open ? "close" : "terminal"} />
      </button>
      <aside
        id="term-dock"
        ref={panelRef}
        className={`term-dock${open ? " open" : ""}`}
        aria-label="Terminal"
        aria-hidden={!open}
        inert={!open}
      >
        <Terminal session={session} variant="panel" active={open} onClose={onClose} onNavigate={onNavigate} />
      </aside>
    </>
  );
}
