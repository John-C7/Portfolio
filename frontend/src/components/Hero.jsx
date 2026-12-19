import { useEffect, useState } from "react";
import { profile, links } from "../data/content";
import { prefersReducedMotion } from "../hooks/hooks";
import { Icon } from "./Icon";
import { Terminal } from "./Terminal";

function RoleRotator({ roles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [roles.length]);
  const prev = (i - 1 + roles.length) % roles.length;
  return (
    <span className="role-rotator">
      {roles.map((r, k) => (
        <span key={r} aria-hidden={k !== i} className={k === prev && k !== i ? "leaving" : undefined}>
          {r}
        </span>
      ))}
    </span>
  );
}

export function Hero({ session, terminalActive }) {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-grid hero-grid-lit" />
        <div className="hero-glow" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>
      <div className="container">
        <div className="hero-inner">
          <div>
            <div className="status-pill reveal">
              <span className="pulse" />
              <span>{profile.status}</span>
            </div>
            <h1 className="reveal" style={{ "--d": "60ms" }}>
              <span className="line">John Charles</span>
              <span className="line grad-text">JT.</span>
            </h1>
            <p className="role-line reveal" style={{ "--d": "120ms" }}>
              <span>~/</span>
              <RoleRotator roles={profile.roles} />
            </p>
            <p className="hero-lead reveal" style={{ "--d": "180ms" }}>
              I build <strong>Java services</strong>, <strong>AWS platforms</strong> and <strong>AI agents</strong> that ship real fixes —
              from Spring 6 migrations and Kafka pipelines to an agent that cleared <strong>~86%</strong> of a team's security findings.
            </p>
            <div className="hero-cta reveal" style={{ "--d": "240ms" }}>
              <a className="btn btn-primary" href="#work">
                See my work <Icon name="arrowRight" />
              </a>
              <a className="btn" href="#contact">
                <Icon name="mail" /> Get in touch
              </a>
              {profile.resumeUrl && (
                <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <Icon name="download" /> Résumé
                </a>
              )}
            </div>
            <div className="hero-meta reveal" style={{ "--d": "300ms" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Icon name="pin" /> {profile.location}
              </span>
              <a href={links.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> John-C7
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> john-charles-jt
              </a>
            </div>
          </div>
          <div className="reveal" style={{ "--d": "200ms", minWidth: 0 }}>
            <Terminal session={session} active={terminalActive} />
            <p className="term-hint">
              <Icon name="terminal" width="14" height="14" /> It's interactive — click and type <span className="kbd">help</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
