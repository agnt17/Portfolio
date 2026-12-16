import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
  Terminal,
} from 'lucide-react';
import {
  DOCMIND_PROJECT,
  EXPERIENCES,
  PROFILE,
  PROOF_METRICS,
  RoleLens,
  SKILL_GROUPS,
} from './data/portfolio';

const ROLE_LENSES: { id: RoleLens; label: string }[] = [
  { id: 'all', label: 'All Impact' },
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'fullstack', label: 'Full-Stack & UI' },
  { id: 'ai', label: 'AI & Data Pipelines' },
];

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('agnt17_theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [activeStageId, setActiveStageId] = useState<string>(
    DOCMIND_PROJECT.pipelineStages[0].id,
  );
  const [roleLens, setRoleLens] = useState<RoleLens>('all');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('agnt17_theme', theme);
  }, [theme]);

  const activeStage =
    DOCMIND_PROJECT.pipelineStages.find((stage) => stage.id === activeStageId) ??
    DOCMIND_PROJECT.pipelineStages[0];

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback: open mailto/tel if clipboard API is unavailable
      window.location.href = field === 'email' ? `mailto:${value}` : `tel:${value}`;
    }
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Aditya Gupta Home">
            <span className="brand-badge">ag</span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#proof-of-work">Proof of Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <a
              href={PROFILE.contact.resumePath}
              download="Aditya_Gupta_Resume.pdf"
              className="btn btn-primary"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero & Positioning */}
        <section className="hero">
          <div className="container">
            <div className="status-row">
              <span className="status-pill">
                <span className="pulse-dot" aria-hidden="true" />
                {PROFILE.availability.status}
              </span>
              <span className="location-pill">
                <MapPin size={13} />
                {PROFILE.availability.onsiteLocations.join(' · ')} &amp;{' '}
                {PROFILE.availability.remoteLabel}
              </span>
            </div>

            <h1 className="hero-title">{PROFILE.headline}</h1>
            <p className="hero-sub">{PROFILE.subheadline}</p>

            <div className="role-tags" aria-label="Target engineering roles">
              {PROFILE.availability.targetRoles.map((role) => (
                <span key={role} className="role-tag">
                  {role}
                </span>
              ))}
            </div>

            <div className="hero-actions">
              <a href="#proof-of-work" className="btn btn-primary btn-lg">
                <span>Inspect Hybrid RAG Architecture</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={PROFILE.contact.resumePath}
                download="Aditya_Gupta_Resume.pdf"
                className="btn btn-lg"
              >
                <Download size={16} />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="social-links">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="GitHub profile"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.contact.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="LeetCode profile"
                >
                  <Code2 size={16} />
                  <span>LeetCode 1904</span>
                </a>
              </div>
            </div>

            <div className="metrics-grid">
              {PROOF_METRICS.map((item) => (
                <article key={item.label} className="metric-card">
                  <div className="metric-value">{item.value}</div>
                  <div className="metric-label">{item.label}</div>
                  <div className="metric-context">{item.context}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Proof of Work: DocMind AI */}
        <section id="proof-of-work" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">Featured Proof of Work</div>
                <h2 className="section-title">Production Hybrid RAG Deep-Dive</h2>
                <p className="section-subtitle">
                  Full architecture breakdown from live production code — ingestion with Hindi OCR
                  fallback, parallel BM25 + Pinecone retrieval, Cohere reranking, and SaaS billing.
                </p>
              </div>
            </div>

            <article className="case-card">
              <div className="case-top">
                <div>
                  <h3 className="case-title">{DOCMIND_PROJECT.title}</h3>
                  <p className="case-subtitle">{DOCMIND_PROJECT.subtitle}</p>
                </div>
                <div className="case-links">
                  <a
                    href={DOCMIND_PROJECT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Live App</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={DOCMIND_PROJECT.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    <Github size={14} />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>

              <p className="case-summary">{DOCMIND_PROJECT.summary}</p>

              <div className="case-stats">
                {DOCMIND_PROJECT.quickStats.map((stat) => (
                  <div key={stat.label} className="case-stat">
                    <div className="case-stat-label">{stat.label}</div>
                    <div className="case-stat-val">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* Interactive Pipeline Stage Explorer */}
              <div className="pipeline-layout">
                <div className="pipeline-tabs" role="tablist" aria-label="RAG pipeline stages">
                  {DOCMIND_PROJECT.pipelineStages.map((stage) => {
                    const isActive = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`pipeline-tab ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveStageId(stage.id)}
                      >
                        <div className="pipeline-tab-step">STAGE {stage.step}</div>
                        <div className="pipeline-tab-title">{stage.title}</div>
                        <div className="pipeline-tab-sub">{stage.subtitle}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="pipeline-panel" role="tabpanel">
                  <div>
                    <div className="pipeline-panel-head">
                      <h4 className="pipeline-panel-title">
                        {activeStage.step}. {activeStage.title}
                      </h4>
                      <span className="spec-badge">{activeStage.latencyOrSpec}</span>
                    </div>
                    <p className="pipeline-panel-summary">{activeStage.summary}</p>
                    <ul className="mechanics-list">
                      {activeStage.mechanics.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="code-ref">
                    <Terminal size={13} />
                    <span>{activeStage.codeRef}</span>
                  </div>
                </div>
              </div>

              <div className="decisions-grid">
                {DOCMIND_PROJECT.decisions.map((item) => (
                  <div key={item.question} className="decision-card">
                    <div className="decision-q">{item.question}</div>
                    <div className="decision-a">{item.decision}</div>
                    <p className="decision-why">{item.rationale}</p>
                  </div>
                ))}
              </div>

              <div className="chip-row" aria-label="DocMind AI tech stack">
                {DOCMIND_PROJECT.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Production Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">Production Experience · 2 Years</div>
                <h2 className="section-title">Where I&apos;ve Shipped</h2>
                <p className="section-subtitle">
                  Filter highlights by role focus to see the exact backend, full-stack, or data
                  pipeline outcomes relevant to your team.
                </p>
              </div>

              <div className="lens-bar" role="group" aria-label="Filter experience by focus">
                {ROLE_LENSES.map((lens) => (
                  <button
                    key={lens.id}
                    type="button"
                    className={`lens-btn ${roleLens === lens.id ? 'active' : ''}`}
                    onClick={() => setRoleLens(lens.id)}
                  >
                    {lens.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="exp-list">
              {EXPERIENCES.map((exp) => (
                <article key={exp.company} className="exp-card">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role">
                        {exp.role} · {exp.company}
                      </h3>
                      <div className="exp-meta">{exp.typeTag}</div>
                    </div>
                    <div className="exp-right">
                      <div className="exp-period">{exp.period}</div>
                      <div className="exp-location">{exp.location}</div>
                    </div>
                  </div>

                  <ul className="exp-bullets">
                    {exp.highlights.map((bullet) => {
                      const matches = roleLens === 'all' || bullet.lenses.includes(roleLens);
                      return (
                        <li
                          key={bullet.metric}
                          className={`exp-bullet ${
                            roleLens === 'all' ? '' : matches ? 'highlighted' : 'dimmed'
                          }`}
                        >
                          <span className="exp-bullet-metric">{bullet.metric}</span>
                          <span>{bullet.text}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="chip-row">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Competitive Programming & Education */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">Foundations</div>
                <h2 className="section-title">Problem Solving &amp; Education</h2>
              </div>
            </div>

            <div className="two-col">
              <article className="info-card">
                <div className="section-eyebrow">
                  <Award size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  Algorithms &amp; SQL
                </div>
                <h3 className="info-card-title">LeetCode Knight — 1904 Max Rating</h3>
                <p className="info-card-sub">
                  Top 4–5% globally with 1,500+ DSA and SQL problems solved across coding
                  platforms.
                </p>
                <a
                  href={PROFILE.contact.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  <span>View LeetCode Profile</span>
                  <ExternalLink size={14} />
                </a>
              </article>

              <article className="info-card">
                <div className="section-eyebrow">
                  <GraduationCap size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
                  B.Tech · Dec. 2021 – May 2025
                </div>
                <h3 className="info-card-title">Harcourt Butler Technical University</h3>
                <p className="info-card-sub">
                  Bachelor of Technology in Information Technology — core CS foundations in data
                  structures, DBMS, operating systems, and distributed systems.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section id="stack" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">Toolkit</div>
                <h2 className="section-title">Technical Stack</h2>
              </div>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <article key={group.category} className="skill-card">
                  <div className="skill-cat">{group.category}</div>
                  <div className="chip-row">
                    {group.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Hiring CTA */}
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-card">
              <div>
                <div className="section-eyebrow">Open to Interviews · Immediate Joiner</div>
                <h2 className="section-title">Let&apos;s talk about your engineering team</h2>
                <p className="section-subtitle">
                  Available for {PROFILE.availability.onsiteLocations.join(', ')} (onsite/hybrid)
                  and {PROFILE.availability.remoteLabel} roles.
                </p>
              </div>

              <div className="contact-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                  <span>
                    {copiedField === 'email' ? 'Email Copied' : PROFILE.contact.email}
                  </span>
                </button>
                <a href={`mailto:${PROFILE.contact.email}`} className="btn">
                  <Mail size={15} />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  className="btn"
                  onClick={() => handleCopy(PROFILE.contact.phone, 'phone')}
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Phone size={15} />}
                  <span>{copiedField === 'phone' ? 'Number Copied' : PROFILE.contact.phone}</span>
                </button>
                <a
                  href={PROFILE.contact.resumePath}
                  download="Aditya_Gupta_Resume.pdf"
                  className="btn"
                >
                  <Download size={15} />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container site-footer">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle})
          </span>
          <span className="mono">Built with React + TypeScript · Deployed via GitHub Pages</span>
        </div>
      </footer>
    </>
  );
}

export default App;
