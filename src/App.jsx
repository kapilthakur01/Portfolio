import React, { useState, useEffect, useRef, useCallback } from 'react';
import Terminal from './cli/Terminal.jsx';
import {
  getProfileSync,
  getProjectsSync,
  getSkillsSync,
  getContactSync,
} from './services/dataService.js';
import styles from './App.module.css';

/* ── Toast helper (singleton) ─────────────────────────── */
function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = useCallback((msg) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);
  return [toast, show];
}

/* ── Main App ─────────────────────────────────────────── */
export default function App() {
  const [mode, setMode] = useState('gui'); // 'gui' | 'cli'
  const [toast, showToast] = useToast();
  const profile = getProfileSync();
  const projects = getProjectsSync();
  const skills = getSkillsSync();
  const contact = getContactSync();

  // Keyboard shortcuts: Ctrl+K and backtick
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMode((m) => (m === 'gui' ? 'cli' : 'gui'));
      } else if (e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== 'input' && tag !== 'textarea') {
          e.preventDefault();
          setMode((m) => (m === 'gui' ? 'cli' : 'gui'));
        }
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Listen for CLI inspect events from project cards
  useEffect(() => {
    function onSwitch(e) { setMode(e.detail); }
    window.addEventListener('portfolio:switchMode', onSwitch);
    return () => window.removeEventListener('portfolio:switchMode', onSwitch);
  }, []);

  // Lock body scroll when in CLI mode
  useEffect(() => {
    document.body.style.overflow = mode === 'cli' ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mode]);

  function copyEmail() {
    const email = contact?.email || profile?.email || 'thakurkapil2007@gmail.com';
    navigator.clipboard?.writeText(email).catch(() => {
      const el = document.createElement('textarea');
      el.value = email;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    });
    showToast(`✓ Copied ${email}`);
  }

  function inspectInCLI(slug) {
    setMode('cli');
    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('portfolio:runTerminalCommand', { detail: { command: `cat ${slug}` } })
      );
    }, 350);
  }

  // ── Skill accent: alternate emerald / cyan per category
  const accentCycle = ['emerald', 'cyan', 'emerald', 'cyan', 'emerald', 'cyan'];

  return (
    <div className={styles.root}>
      {/* Ambient top glow */}
      <div className={styles.ambientGlow} aria-hidden="true" />

      {/* ── NAVBAR ─────────────────────────────────── */}
      <header className={styles.navbar}>
        <div className={styles.navInner}>
          {/* Brand */}
          <a href="#top" className={styles.brand} onClick={() => setMode('gui')}>
            <span className={styles.brandBadge}>KT</span>
            <span className={styles.brandName}>
              kapil<span className={styles.brandAccent}>.dev</span>
            </span>
          </a>

          {/* Nav links — only in GUI mode on desktop */}
          {mode === 'gui' && (
            <nav className={styles.navLinks} aria-label="Main navigation">
              <a href="#about" className={styles.navLink}>About</a>
              <a href="#projects" className={styles.navLink}>Projects</a>
              <a href="#stack" className={styles.navLink}>Stack</a>
              <a href="#contact" className={styles.navLink}>Contact</a>
              <a
                href={profile?.resume_pdf || '/img/Resume.pdf'}
                download
                className={styles.navResumeBtn}
              >
                <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3" />
                </svg>
                Resume
              </a>
            </nav>
          )}

          {/* Mode switcher */}
          <div className={styles.navRight}>
            <div className={styles.modeSwitcher} role="group" aria-label="Interface mode">
              <button
                type="button"
                className={`${styles.modeBtn} ${mode === 'gui' ? styles.modeBtnActiveGui : styles.modeBtnInactive}`}
                onClick={() => setMode('gui')}
              >
                <svg className={styles.modeIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>GUI Mode</span>
              </button>
              <button
                type="button"
                className={`${styles.modeBtn} ${mode === 'cli' ? styles.modeBtnActiveCli : styles.modeBtnInactive}`}
                onClick={() => setMode('cli')}
              >
                <span className={styles.cliPrompt}>&gt;_</span>
                <span>CLI Mode</span>
              </button>
            </div>
            <button
              type="button"
              className={styles.kbdHint}
              onClick={() => setMode(mode === 'gui' ? 'cli' : 'gui')}
              title="Press ` or Ctrl+K to switch modes"
            >
              <kbd>Ctrl+K</kbd>
              <span className={styles.kbdSep}>/</span>
              <kbd>`</kbd>
            </button>
          </div>
        </div>
      </header>

      {/* ── GUI VIEW ───────────────────────────────── */}
      <main
        id="top"
        className={`${styles.guiView} ${mode !== 'gui' ? styles.hidden : ''}`}
        aria-hidden={mode !== 'gui'}
      >
        {/* 1. HERO */}
        <section className={styles.hero}>
          <div className={styles.statusPill}>
            <span className={styles.statusDotWrap}>
              <span className={styles.statusPing} />
              <span className={styles.statusDot} />
            </span>
            Open to Software Engineering Roles
          </div>
          <h1 className={styles.heroTitle}>{profile?.name || 'Kapil Thakur'}</h1>
          <p className={styles.heroBio}>
            {profile?.tagline || 'Full-Stack Developer & CSE Student.'}
          </p>
          <div className={styles.heroCtas}>
            <a href="#projects" className={styles.ctaPrimary}>
              Explore Projects
              <svg className={styles.ctaIcon} fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
            <button type="button" className={styles.ctaSecondary} onClick={() => setMode('cli')}>
              Open Terminal
              <span className={styles.ctaCliGlyph}>&gt;_</span>
            </button>
          </div>
        </section>

        {/* 2. BENTO: SKILLS */}
        <section id="about" className={styles.section}>
          <div id="stack" className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow} style={{ color: 'var(--emerald)' }}>01 // Capabilities &amp; Stack</p>
              <h2 className={styles.sectionTitle}>Engineering Bento</h2>
            </div>
            <p className={styles.sectionDesc}>
              Combining low-level CS fundamentals with modern full-stack tooling to ship resilient systems.
            </p>
          </div>

          <div className={styles.bentoGrid}>
            {/* Full-Stack card */}
            <div className={`${styles.bentoCard} ${styles.bentoWide}`}>
              <div className={styles.bentoCardHead}>
                <div className={`${styles.bentoIcon} ${styles.bentoIconEmerald}`}>
                  <svg className={styles.bentoSvg} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className={styles.bentoMeta}>MERN + WS</span>
              </div>
              <h3 className={styles.bentoCardTitle}>Full-Stack &amp; Real-Time</h3>
              <p className={styles.bentoCardDesc}>
                End-to-end web architectures with low-latency bi-directional communication, responsive UIs, and RESTful APIs.
              </p>
              <div className={styles.pillsRow}>
                {(skills.find(s => s.category === 'Frontend')?.items || []).concat(
                  skills.find(s => s.category === 'Backend')?.items || []
                ).slice(0, 7).map((item) => (
                  <span key={item} className={styles.pill}>{item}</span>
                ))}
                {/* Highlight Socket.IO */}
                <span className={`${styles.pill} ${styles.pillEmerald}`}>Socket.IO</span>
              </div>
            </div>

            {/* Core CS card */}
            <div className={`${styles.bentoCard} ${styles.bentoNarrow}`}>
              <div className={styles.bentoCardHead}>
                <div className={`${styles.bentoIcon} ${styles.bentoIconCyan}`}>
                  <svg className={styles.bentoSvg} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span className={styles.bentoMeta}>B.E. CSE</span>
              </div>
              <h3 className={styles.bentoCardTitle}>Core CS &amp; Languages</h3>
              <p className={styles.bentoCardDesc}>
                Strong algorithmic problem-solving paired with systems programming and containerized workflows.
              </p>
              <div className={styles.pillsRow}>
                {(skills.find(s => s.category === 'Languages')?.items || []).slice(0, 3).map((item) => (
                  <span key={item} className={`${styles.pill} ${styles.pillCyan}`}>{item}</span>
                ))}
                {(skills.find(s => s.category === 'CS Fundamentals')?.items || []).slice(0, 3).map((item) => (
                  <span key={item} className={styles.pill}>{item}</span>
                ))}
              </div>
            </div>

            {/* Engineering focus bar — full width */}
            <div className={`${styles.bentoCard} ${styles.bentoFull}`}>
              <div className={styles.bentoBar}>
                <div className={styles.bentoBarLeft}>
                  <div className={styles.bentoBarDot} />
                  <div>
                    <h3 className={styles.bentoBarTitle}>Engineering Focus</h3>
                    <p className={styles.bentoCardDesc}>
                      Designing systems that handle concurrency, spatial queries, and isolated untrusted code execution safely.
                    </p>
                  </div>
                </div>
                <div className={styles.focusGrid}>
                  {[
                    { num: '01', label: 'Real-Time Systems', color: 'emerald' },
                    { num: '02', label: 'Geospatial Indexing', color: 'cyan' },
                    { num: '03', label: 'Container Sandboxing', color: 'emerald' },
                    { num: '04', label: 'MERN Architecture', color: 'cyan' },
                  ].map(({ num, label, color }) => (
                    <div key={num} className={styles.focusCell}>
                      <p className={`${styles.focusNum} ${color === 'cyan' ? styles.focusNumCyan : styles.focusNumEmerald}`}>{num}</p>
                      <p className={styles.focusLabel}>{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROJECTS */}
        <section id="projects" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow} style={{ color: 'var(--cyan)' }}>02 // Selected Works</p>
              <h2 className={styles.sectionTitle}>Featured Projects</h2>
            </div>
            <p className={styles.sectionDesc}>
              Click <span className={styles.inlineAccent}>&gt;_ Inspect in CLI</span> on any card to dive into its architecture in the terminal.
            </p>
          </div>

          <div className={styles.projectsGrid}>
            {projects.map((p, i) => {
              const accent = i % 2 === 0 ? 'emerald' : 'cyan';
              return (
                <article key={p._id} className={styles.projectCard}>
                  <div>
                    <div className={styles.projectCardTop}>
                      <span className={`${styles.projectBadge} ${accent === 'cyan' ? styles.projectBadgeCyan : styles.projectBadgeEmerald}`}>
                        {p.subtitle?.split(' ').slice(0, 2).join(' ') || 'Project'}
                      </span>
                      <span className={styles.projectCatHint}>cat {p.slug}</span>
                    </div>
                    <h3 className={`${styles.projectTitle} ${accent === 'cyan' ? styles.projectTitleCyan : styles.projectTitleEmerald}`}>
                      {p.name}
                    </h3>
                    <p className={styles.projectDesc}>
                      {p.highlights?.[0] || p.subtitle}
                    </p>
                  </div>
                  <div className={styles.projectCardBottom}>
                    <div className={styles.projectStack}>
                      {p.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className={styles.projectTag}>{tech}</span>
                      ))}
                      {p.stack.length > 4 && (
                        <span className={styles.projectTag}>+{p.stack.length - 4}</span>
                      )}
                    </div>
                    <div className={styles.projectActions}>
                      <button
                        type="button"
                        className={`${styles.inspectBtn} ${accent === 'cyan' ? styles.inspectBtnCyan : styles.inspectBtnEmerald}`}
                        onClick={() => inspectInCLI(p.slug)}
                      >
                        <span>&gt;_ Inspect in CLI</span>
                        <svg className={styles.arrowIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.liveLinkBtn}
                        >
                          <svg className={styles.liveIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Live
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.ghLinkBtn}
                        >
                          <svg className={styles.liveIcon} fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. CONTACT */}
        <section id="contact" className={`${styles.section} ${styles.contactSection}`}>
          <div className={styles.contactCard}>
            <div className={styles.contactLeft}>
              <p className={styles.sectionEyebrow} style={{ color: 'var(--emerald)' }}>03 // Get In Touch</p>
              <h2 className={styles.contactTitle}>Let's build something fast &amp; scalable.</h2>
              <p className={styles.contactDesc}>
                Currently looking for Software Engineering internships and full-time roles. Reach out directly via email or connect on GitHub and LinkedIn.
              </p>
            </div>
            <div className={styles.contactBtns}>
              <button type="button" className={styles.copyEmailBtn} onClick={copyEmail}>
                <svg className={styles.ctaIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Email
              </button>
              <a href={contact?.github || profile?.links?.github || '#'} target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                <svg className={styles.ctaIcon} fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a href={contact?.linkedin || profile?.links?.linkedin || '#'} target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                <svg className={styles.ctaIcon} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn
              </a>
              <a
                href={profile?.resume_pdf || '/img/Resume.pdf'}
                download
                className={styles.resumeDownloadBtn}
              >
                <svg className={styles.ctaIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a1 1 0 001 1h16a1 1 0 001-1v-3" />
                </svg>
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>© 2026 {profile?.name || 'Kapil Thakur'}. Engineered with precision.</p>
          <p className={styles.footerMono}>Press <span className={styles.footerKbd}>`</span> or <span className={styles.footerKbd}>Ctrl+K</span> for CLI Mode</p>
        </footer>
      </main>

      {/* ── CLI VIEW ───────────────────────────────── */}
      <div
        className={`${styles.cliView} ${mode !== 'cli' ? styles.hidden : ''}`}
        aria-hidden={mode !== 'cli'}
      >
        <Terminal switchMode={(m) => setMode(m === 'landing' ? 'gui' : m)} />
      </div>

      {/* ── TOAST ──────────────────────────────────── */}
      {toast && (
        <div className={styles.toast} role="alert">
          <span className={styles.toastIcon}>
            <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" width="14" height="14">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <span className={styles.toastMsg}>{toast}</span>
        </div>
      )}
    </div>
  );
}
