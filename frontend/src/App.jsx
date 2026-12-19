import { useCallback, useEffect, useState } from "react";
import { nav } from "./data/content";
import { useActiveSection, useRevealOnScroll, useScrolled, useSpotlight, useTheme, useToast } from "./hooks/hooks";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About, Awards, Contact, Education, Experience, Footer, Research, Skills, Work } from "./components/Sections";
import { CommandPalette } from "./components/CommandPalette";
import { useCursorFx, useFxPreference } from "./hooks/cursorFx";
import { Icon } from "./components/Icon";
import { TerminalDock } from "./components/Terminal";
import { useTerminalSession } from "./hooks/terminal";

const SECTION_IDS = nav.map((n) => n.id);

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [fx, toggleFx] = useFxPreference();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);
  const session = useTerminalSession({ onToggleTheme: toggleTheme });
  const [toastMsg, toast] = useToast();
  const active = useActiveSection(SECTION_IDS);
  const pastHero = useScrolled(900);

  useRevealOnScroll();
  useSpotlight(fx);
  useCursorFx(fx);

  const onToggleFx = useCallback(() => {
    toggleFx();
    toast(`Cursor effects ${fx ? "off" : "on"}`);
  }, [fx, toggleFx, toast]);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openDock = useCallback(() => setDockOpen(true), []);
  const closeDock = useCallback(() => setDockOpen(false), []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === "`" && !typing && !e.metaKey && !e.ctrlKey) {
        // Quake-style: backtick toggles the terminal panel.
        e.preventDefault();
        setDockOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="progress" aria-hidden="true" />
      <Header active={active} theme={theme} onToggleTheme={toggleTheme} fx={fx} onToggleFx={onToggleFx} onOpenPalette={openPalette} />
      <main id="main" tabIndex={-1} style={{ outline: "none" }}>
        <Hero session={session} terminalActive={!dockOpen} />
        <About />
        <Experience />
        <Education />
        <Work />
        <Research />
        <Awards />
        <Skills />
        <Contact toast={toast} />
      </main>
      <Footer />

      <TerminalDock session={session} open={dockOpen} onOpen={openDock} onClose={closeDock} />
      <button
        className={`icon-btn to-top${pastHero && !dockOpen ? " show" : ""}`}
        aria-label="Back to top"
        tabIndex={pastHero && !dockOpen ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="arrowUp" />
      </button>

      <CommandPalette isOpen={paletteOpen} onClose={closePalette} onToggleTheme={toggleTheme} fx={fx} onToggleFx={onToggleFx} onOpenTerminal={openDock} toast={toast} />
      <div className={`toast${toastMsg ? " show" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
