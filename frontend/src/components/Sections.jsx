import { useEffect, useId, useRef, useState } from "react";
import {
  achievements,
  certifications,
  education,
  experience,
  schooling,
  featured,
  links,
  profile,
  projectFilters,
  projects,
  research,
  skills,
} from "../data/content";
import { copyText, prefersReducedMotion } from "../hooks/hooks";
import { CoverArt } from "./CoverArt";
import { Icon } from "./Icon";

function SectionHead({ index, eyebrow, title, children }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">
        {index} · {eyebrow}
      </span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

/* --------------------------------------------------------------------- About */

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead index="01" eyebrow="about" title={<span id="about-title">Building reliable backend systems and platforms.</span>} />
        <div className="about-grid">
          <div className="about-copy reveal">
            <p>
              I'm a <strong>backend and platform engineer</strong> at IG Group, where I work on the middleware estate behind{" "}
              <strong>IG Help & Support</strong> and live chat — the Java services, queues, gateways and pipelines that clients never see but
              always feel.
            </p>
            <p>
              My work sits where <strong>legacy meets leverage</strong>: upgrading Spring estates that haven't moved in years, re-shaping Kafka
              consumers so they stop rebalancing under load, writing the Terraform and CI templates other teams build on, and building{" "}
              <strong>AI agents with guard-rails</strong> — ones that open reviewed merge requests and evidenced on-call hypotheses, not
              surprises.
            </p>
            <p>
              Before IG I published two papers on <strong>handwritten-document digitization with OCR and LLMs</strong>, and won or placed at
              hackathons across Bangalore — most recently <strong>2nd Place at TechTonic 2024</strong>.
            </p>
          </div>
          <div className="about-side">
            <div className="card fact reveal" style={{ "--d": "60ms" }}>
              <span className="mono">currently</span>
              <b>Graduate Trainee — Backend Developer</b>
              <span>IG Group · Digital Servicing Tech · since Sep 2025</span>
            </div>
            <div className="card fact reveal" style={{ "--d": "120ms" }}>
              <span className="mono">education</span>
              <b>{education.degree}</b>
              <span>
                {education.school} · {education.score}
              </span>
            </div>
            <div className="card fact reveal" style={{ "--d": "180ms" }}>
              <span className="mono">beyond code</span>
              <b>Toastmasters International</b>
              <span>IGrow India Leaders Toastmasters · Presentation Mastery pathway</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Experience */

export function Experience() {
  const [sel, setSel] = useState(0);
  const tabsId = useId();
  const tabRefs = useRef([]);
  const job = experience[sel];

  // On phones the tabs are a horizontal strip — keep the selected one centred
  // by scrolling the strip itself (never the page).
  const select = (i) => {
    setSel(i);
    const tab = tabRefs.current[i];
    const strip = tab?.parentElement;
    if (strip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({
        left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  const onKey = (e) => {
    const n = experience.length;
    const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let next;
    if (dir) next = (sel + dir + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    select(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section className="section" id="experience" aria-labelledby="exp-title">
      <div className="container">
        <SectionHead index="02" eyebrow="experience" title={<span id="exp-title">Where I've shipped.</span>}>
          A year into production engineering at IG Group, after two internships building and testing Java and Node services.
        </SectionHead>

        <div className="exp reveal">
          <div className="exp-tabs" role="tablist" aria-label="Employers" aria-orientation="vertical" onKeyDown={onKey}>
            {experience.map((x, i) => (
              <button
                key={x.company}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`${tabsId}-tab-${i}`}
                aria-controls={`${tabsId}-panel`}
                aria-selected={sel === i}
                tabIndex={sel === i ? 0 : -1}
                className="exp-tab"
                onClick={() => select(i)}
              >
                <b>{x.company}</b>
                <span>{x.period}</span>
              </button>
            ))}
          </div>

          <div className="card exp-panel" role="tabpanel" id={`${tabsId}-panel`} aria-labelledby={`${tabsId}-tab-${sel}`} key={sel}>
            <div className="exp-head">
              <h3>
                {job.role} <em>@ {job.company}</em>
              </h3>
              {job.current && (
                <span className="now-badge">
                  <span className="pulse" /> now
                </span>
              )}
            </div>
            <p className="exp-sub">
              {[job.team, job.location, job.period].filter(Boolean).join(" · ")}
            </p>
            <ul className={`exp-list${job.highlights.length > 2 ? " two" : ""}`}>
              {job.highlights.map((h) => (
                <li className="exp-item" key={h.title}>
                  <h4>{h.title}</h4>
                  <p>{h.body}</p>
                </li>
              ))}
            </ul>
            <div className="tag-row">
              {job.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Education */

export function Education() {
  return (
    <section className="section section-sm" id="education" aria-labelledby="edu-title">
      <div className="container">
        <SectionHead index="03" eyebrow="education" title={<span id="edu-title">Education.</span>} />
        <ol className="edu-list">
          <li className="card spot edu edu-main reveal">
            <span className="edu-icon" aria-hidden="true">
              <Icon name="cap" />
            </span>
            <div className="edu-text">
              <span className="mono">{education.period}</span>
              <b>{education.degree}</b>
              <span>{education.school}, Bangalore</span>
            </div>
            <span className="edu-score">{education.score}</span>
          </li>
          {schooling.map((s, i) => (
            <li className="card spot edu reveal" key={s.level} style={{ "--d": `${(i + 1) * 70}ms` }}>
              <span className="edu-icon" aria-hidden="true">
                <Icon name="book" />
              </span>
              <div className="edu-text">
                <span className="mono">{[s.level, s.period].filter(Boolean).join(" · ")}</span>
                <b>{s.school}</b>
                <span>{s.board}</span>
              </div>
              <span className="edu-score">{s.score}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- Work */

const PIPE = [
  { icon: "image", label: "Scan", caption: "Grayscale → Gaussian blur → Otsu threshold" },
  { icon: "layers", label: "4× OCR", caption: "Custom CRNN-CTC (ONNX) · PaddleOCR · EasyOCR · Tesseract" },
  { icon: "filter", label: "ROVER", caption: "Weighted character voting merges the four hypotheses" },
  { icon: "sparkles", label: "Gemini", caption: "LLM repairs words using sentence-level context" },
  { icon: "text", label: "Text", caption: "Clean text + annotated image + downloadable PDF" },
];

function Pipeline() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const resume = useRef();
  // Pin a step; on touch (no mouseleave) auto-play resumes after a few seconds.
  const pin = (i) => {
    setPaused(true);
    setStep(i);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 6000);
  };
  useEffect(() => () => clearTimeout(resume.current), []);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || prefersReducedMotion()) return;
    const t = setInterval(() => setStep((s) => (s + 1) % PIPE.length), 1800);
    return () => clearInterval(t);
  }, [paused, visible]);

  return (
    <div
      className="pipeline"
      ref={ref}
      onMouseLeave={() => {
        clearTimeout(resume.current);
        setPaused(false);
      }}
      role="group"
      aria-label="OCR pipeline stages"
    >
      {PIPE.map((p, i) => (
        <button
          key={p.label}
          className={`pipe-step${i <= step ? " on" : ""}`}
          onMouseEnter={() => pin(i)}
          onFocus={() => pin(i)}
          onClick={() => pin(i)}
          aria-pressed={i === step}
        >
          <span className="dot">
            <Icon name={p.icon} />
          </span>
          {p.label}
        </button>
      ))}
      <p className="pipe-caption" aria-live="polite">
        {PIPE[step].caption}
      </p>
    </div>
  );
}

function LinkButtons({ items }) {
  return items.map((l) => (
    <a key={l.href} className="btn btn-sm" href={l.href} target="_blank" rel="noreferrer">
      <Icon name={l.kind === "github" ? "github" : l.kind === "paper" ? "book" : "arrowUpRight"} />
      {l.label}
    </a>
  ));
}

function FeatureCard({ f }) {
  return (
    <article className="card spot tilt feature reveal" style={{ "--h": f.hue }} id={`work-${f.id}`}>
      <div className="cover">
        <CoverArt glyph={f.glyph} />
        <span className="cover-label">{f.stack.slice(0, 3).join(" · ")}</span>
      </div>
      <div className="feature-body">
        {f.kicker && <span className="kicker">{f.kicker}</span>}
        <h3>{f.title}</h3>
        <p>{f.summary}</p>
        {f.pipeline && <Pipeline />}
        <ul className="points">
          {f.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="tag-row" style={{ marginTop: 0 }}>
          {f.stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        {(f.links.length > 0 || f.note) && (
          <div className="feature-foot">
            <LinkButtons items={f.links} />
            {f.note && <span className="note">{f.note}</span>}
          </div>
        )}
      </div>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.tags.includes(filter));

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead index="04" eyebrow="selected work" title={<span id="work-title">Things I've built.</span>}>
          Production agents, published research and award-winning hackathon builds.
        </SectionHead>

        <div className="featured">
          {featured.map((f) => (
            <FeatureCard key={f.id} f={f} />
          ))}
        </div>

        <div className="filters reveal" role="group" aria-label="Filter projects">
          <h3>More projects</h3>
          {projectFilters.map((f) => (
            <button key={f.key} className="filter" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid" aria-live="polite">
          {shown.map((p, i) => (
            <article className="card spot tilt proj" key={`${filter}-${p.title}`} style={{ "--h": p.hue, animationDelay: `${i * 40}ms` }}>
              <div className="proj-top">
                <span className="proj-icon" aria-hidden="true">
                  {p.title[0]}
                </span>
                <h4>{p.title}</h4>
              </div>
              <p>{p.blurb}</p>
              <div className="proj-stack">
                {p.stack.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="proj-links">
                <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} source code on GitHub`}>
                  <Icon name="github" /> Code
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}>
                    <Icon name="arrowUpRight" /> Live
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="more-link">
          <a className="btn" href={`${links.github}?tab=repositories`} target="_blank" rel="noreferrer">
            <Icon name="github" /> All repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Research */

export function Research() {
  return (
    <section className="section" id="research" aria-labelledby="research-title">
      <div className="container">
        <SectionHead index="05" eyebrow="research" title={<span id="research-title">Published work.</span>}>
          Two published papers from my final-year project on handwritten-document digitization — the survey, then the system.
        </SectionHead>
        <div className="papers">
          {research.map((r, i) => (
            <article className="card spot tilt paper reveal" key={r.title} style={{ "--d": `${i * 80}ms` }}>
              <div className="paper-meta">
                <b>Paper {String(i + 1).padStart(2, "0")}</b>
                <span>{r.date}</span>
              </div>
              <h3>{r.title}</h3>
              <p className="venue">
                {r.venue} <span>· {r.detail}</span>
              </p>
              <p className="abstract">{r.abstract}</p>
              <p className="authors">
                {r.authors.split("John Charles JT").map((part, k, arr) => (
                  <span key={k}>
                    {part}
                    {k < arr.length - 1 && <b>John Charles JT</b>}
                  </span>
                ))}
              </p>
              <div className="paper-links">
                {r.links.map((l) => (
                  <a key={l.href} className="btn btn-sm" href={l.href} target="_blank" rel="noreferrer">
                    <Icon name={l.label === "PDF" ? "file" : "book"} /> {l.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="more-link reveal">
          <a className="btn" href="https://github.com/John-C7/Document-Digitization-OCR-LLM" target="_blank" rel="noreferrer">
            <Icon name="github" /> Implementation: Document-Digitization-OCR-LLM
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Awards */

const TIER = {
  gold: { color: "var(--gold)", label: "1st", icon: null },
  silver: { color: "var(--silver)", label: "2nd", icon: null },
  bronze: { color: "var(--bronze)", label: "3rd", icon: null },
  award: { color: "var(--accent)", icon: "trophy" },
  org: { color: "var(--accent-2)", icon: "users" },
};

export function Awards() {
  return (
    <section className="section" id="awards" aria-labelledby="awards-title">
      <div className="container">
        <SectionHead index="06" eyebrow="awards" title={<span id="awards-title">Recognition.</span>}>
          Hackathon podiums, a performance award at IG, and events I organised.
        </SectionHead>
        <ol className="awards">
          {achievements.map((a, i) => {
            const t = TIER[a.tier];
            return (
              <li
                key={a.title}
                className={`card spot award reveal${a.highlight ? " highlight" : ""}`}
                style={{ "--tc": t.color, "--d": `${Math.min(i, 5) * 50}ms` }}
              >
                <span className="award-date">{a.date}</span>
                <span className="medal" aria-hidden="true">
                  {t.icon ? <Icon name={t.icon} /> : t.label}
                </span>
                <div>
                  <h3>
                    {a.title}
                    {a.highlight && <span className="new">TechTonic</span>}
                  </h3>
                  <div className="org">{a.org}</div>
                  <p>{a.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Skills */

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead index="07" eyebrow="toolbox" title={<span id="skills-title">What I work with.</span>} />
        <div className="skills">
          {skills.map((g, i) => (
            <div className="card skill-group reveal" key={g.group} style={{ "--d": `${(i % 3) * 60}ms` }}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="card certs reveal">
          <h3 className="mono" style={{ fontSize: 13, color: "var(--text-3)", letterSpacing: 0, textTransform: "uppercase" }}>
            Certifications
          </h3>
          <ul>
            {certifications.map((c) => (
              <li key={c}>
                <Icon name="check" /> {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Contact */

export function Contact({ toast }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const ok = await copyText(profile.email);
    if (ok) {
      setCopied(true);
      toast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    }
  };
  const socials = [
    { name: "github", href: links.github, label: "GitHub" },
    { name: "linkedin", href: links.linkedin, label: "LinkedIn" },
    { name: "leetcode", href: links.leetcode, label: "LeetCode" },
    { name: "kaggle", href: links.kaggle, label: "Kaggle" },
    { name: "codepen", href: links.codepen, label: "CodePen" },
  ];
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="card contact-card reveal">
          <span className="eyebrow">08 · contact</span>
          <h2 id="contact-title">
            Let's build something <span className="grad-text">solid.</span>
          </h2>
          <p>Open to conversations about backend, platform and AI-agent engineering. The fastest way to reach me is email.</p>
          <div className="email-row">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" /> {profile.email}
            </a>
            <button className="btn" onClick={copy} aria-label="Copy email address">
              <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                <Icon name={s.name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name} · Bangalore</span>
        <span className="mono">
          Built with Preact + Vite<span className="touch-hide"> · press <span className="kbd">/</span> to search</span>
        </span>
      </div>
    </footer>
  );
}
