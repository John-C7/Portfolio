import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./hooks";
import { links, profile, resumes } from "../data/content";

// Intro script. `cmd` lines are typed, everything else prints instantly.
// Each segment is [className, text]; classes map to terminal colours in CSS.
const SCRIPT = [
  { cmd: "whoami" },
  { out: [["c", "john-charles-jt"], ["o", " — backend & platform engineer"]] },
  { cmd: "cat now.yaml" },
  { out: [["k", "company"], ["o", ": IG Group · Digital Servicing Tech"]] },
  { out: [["k", "stack"], ["o", ":   [java, spring, kafka, aws, terraform]"]] },
  { out: [["k", "focus"], ["o", ":   agents that turn findings into MRs"]] },
  { cmd: "./remediation-agent --scan snyk,wiz" },
  { out: [["g", "✔ "], ["o", "~86% of findings cleared · MRs raised for review"]] },
  { cmd: "bench token-generator --p95" },
  { out: [["y", "165ms"], ["o", " → "], ["g", "12ms"], ["o", "  (java21 → node22)"]] },
];

const HELP = [
  [["k", "help"], ["o", "       list commands"]],
  [["k", "about"], ["o", "      who I am"]],
  [["k", "projects"], ["o", "   jump to featured work"]],
  [["k", "papers"], ["o", "     published research"]],
  [["k", "education"], ["o", "  degree & schooling"]],
  [["k", "awards"], ["o", "     hackathons & awards"]],
  [["k", "download"], ["o", "   download my résumé  ("], ["k", "download java"], ["o", ")"]],
  [["k", "contact"], ["o", "    get in touch"]],
  [["k", "github"], ["o", "     open GitHub"]],
  [["k", "theme"], ["o", "      toggle light / dark"]],
  [["k", "history"], ["o", "    commands you've run"]],
  [["k", "clear"], ["o", "      clear the screen"]],
];

/** Every command name, for Tab completion. */
export const COMMANDS = [
  "help", "about", "whoami", "projects", "work", "papers", "research", "education", "awards",
  "download", "download java", "download platform", "resume", "contact", "email", "github",
  "theme", "history", "clear", "sudo hire-me",
];

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

function downloadFile(href, name) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * One terminal session shared by the hero terminal and the floating side-panel terminal,
 * so whatever a visitor typed up top is already there when they open the panel.
 * `run` returns true when the command navigated somewhere on the page.
 */
export function useTerminalSession({ onToggleTheme }) {
  const [lines, setLines] = useState([]); // {cmd} | {out}
  const [typing, setTyping] = useState(""); // command currently being typed by the intro
  const [done, setDone] = useState(false);
  const history = useRef([]); // commands the visitor ran, oldest first

  // Play the intro script once, character by character.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setLines(SCRIPT);
      setDone(true);
      return;
    }
    let cancelled = false;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(500);
      for (const step of SCRIPT) {
        if (cancelled) return;
        if (step.cmd) {
          for (let i = 1; i <= step.cmd.length; i++) {
            if (cancelled) return;
            setTyping(step.cmd.slice(0, i));
            await wait(28 + Math.random() * 40);
          }
          await wait(160);
          setTyping("");
          setLines((l) => [...l, step]);
          await wait(220);
        } else {
          setLines((l) => [...l, step]);
          await wait(90);
        }
      }
      if (!cancelled) setDone(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const run = useCallback(
    (raw) => {
      const cmd = raw.trim().toLowerCase().replace(/\s+/g, " ");
      const echo = { cmd: raw.trim() || " " };
      const print = (...out) => setLines((l) => [...l, echo, ...out.map((o) => ({ out: o }))]);
      if (cmd && history.current[history.current.length - 1] !== raw.trim()) history.current.push(raw.trim());

      const download = (key) => {
        if (!resumes.length) {
          print([["y", "! "], ["o", "no résumé PDF is published yet — contact "], ["k", profile.email]]);
          return false;
        }
        const r = resumes.find((x) => x.key === key) || resumes[0];
        print([["g", "↓ "], ["o", `downloading ${r.file}`]], [["o", "  other: "], ...resumes.filter((x) => x !== r).flatMap((x) => [["k", `download ${x.key}`], ["o", `  (${x.label})`]])]);
        downloadFile(r.href, r.file);
        return false;
      };

      switch (cmd) {
        case "":
          setLines((l) => [...l, echo]);
          return false;
        case "help":
        case "ls":
          print(...HELP);
          return false;
        case "about":
        case "whoami":
          print([["o", profile.summary]]);
          return false;
        case "projects":
        case "work":
          print([["g", "→ "], ["o", "scrolling to featured work"]]);
          go("work");
          return true;
        case "papers":
        case "research":
          print([["g", "→ "], ["o", "2 papers: JOITS (Jan 2025) · ACN conference (May 2025)"]]);
          go("research");
          return true;
        case "education":
        case "edu":
          print(
            [["k", "B.E. CSE"], ["o", "   DSATM, Bangalore · 2021–2025 · CGPA 9.0"]],
            [["k", "Class 12"], ["o", "   Christ Junior College · Karnataka PU · 94.16%"]],
            [["k", "Class 10"], ["o", "   Christ ICSE School · ICSE · 93.83%"]]
          );
          go("education");
          return true;
        case "awards":
          print([["y", "🥈 "], ["o", "2nd Place, TechTonic 2024 · 🥇 1st Place, Hack-A-League 2024"]]);
          go("awards");
          return true;
        case "download":
        case "resume":
        case "download resume":
          return download(resumes[0]?.key);
        case "contact":
        case "email":
          print([["o", profile.email]]);
          go("contact");
          return true;
        case "github":
          print([["g", "→ "], ["o", links.github]]);
          window.open(links.github, "_blank", "noopener");
          return false;
        case "theme":
          print([["g", "✔ "], ["o", "theme toggled"]]);
          onToggleTheme();
          return false;
        case "history":
          print(...history.current.map((h, i) => [["y", String(i + 1).padStart(4, " ")], ["o", `  ${h}`]]));
          return false;
        case "clear":
          setLines([]);
          return false;
        case "sudo hire-me":
        case "hire-me":
          print([["g", "✔ "], ["o", "permission granted — opening contact"]]);
          go("contact");
          return true;
        default: {
          const m = cmd.match(/^download (\w+)$/);
          if (m) {
            if (!resumes.length) return download(m[1]);
            if (resumes.some((r) => r.key === m[1])) return download(m[1]);
            print([["o", `no résumé called "${m[1]}" — try `], ...resumes.flatMap((x, i) => [...(i ? [["o", " or "]] : []), ["k", `download ${x.key}`]])]);
            return false;
          }
          print([["o", `command not found: ${cmd.split(" ")[0]} — try `], ["k", "help"]]);
          return false;
        }
      }
    },
    [onToggleTheme]
  );

  return { lines, typing, done, run, history };
}
