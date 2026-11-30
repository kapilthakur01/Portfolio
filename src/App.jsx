import React, { useState } from 'react';
import CliMode from './modes/CliMode.jsx';
import GuiMode from './modes/GuiMode.jsx';
import { getProfileSync } from './services/dataService.js';
import styles from './App.module.css';

const STORAGE_KEY = 'portfolio_mode';

/**
 * App — top-level mode router.
 * Modes: 'landing' | 'cli' | 'gui'
 * Always starts at landing so the visitor always chooses.
 * The last-used mode is remembered only to show a hint badge.
 */
export default function App() {
  const [mode, setMode] = useState('landing');
  const lastUsed = localStorage.getItem(STORAGE_KEY);

  function switchMode(next) {
    setMode(next);
    if (next !== 'landing') {
      localStorage.setItem(STORAGE_KEY, next);
    }
  }

  if (mode === 'cli') return <CliMode switchMode={switchMode} />;
  if (mode === 'gui') return <GuiMode switchMode={switchMode} />;

  // Always show the picker
  return <Landing onPick={switchMode} lastUsed={lastUsed} />;
}

/* ── Landing picker ─────────────────────────────────────────── */
function Landing({ onPick, lastUsed }) {
  const [hovered, setHovered] = useState(null);
  const profile = getProfileSync();
  const photoSrc = profile?.photo || '/img/Me.jpeg';

  return (
    <div className={styles.landing}>
      {/* Ambient glow blobs */}
      <div className={styles.blobLeft} aria-hidden="true" />
      <div className={styles.blobRight} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.avatarWrap}>
          <img
            src={photoSrc}
            alt={profile?.name || 'Portfolio'}
            className={styles.avatar}
            width={112}
            height={112}
          />
        </div>
        <div className={styles.nameplate}>
          <span className={styles.nameDim}>visitor@</span>
          <span className={styles.nameBright}>{profile?.name?.split(' ')[0]?.toLowerCase() || 'kapil'}</span>
          <span className={styles.nameDim}>:~$</span>
        </div>
        <h1 className={styles.title}>
          {profile?.name || 'Kapil Thakur'}
        </h1>
        <p className={styles.role}>{profile?.role || 'MERN Stack Developer'}</p>
        <div className={styles.statusPill}>
          <span className={styles.statusDot} />
          Available for Roles
        </div>
      </header>

      <p className={styles.prompt}>Choose an interface:</p>

      <div className={styles.cards}>
        {/* GUI card */}
        <button
          id="pick-gui"
          className={`${styles.card} ${hovered === 'gui' ? styles.cardActive : ''}`}
          onMouseEnter={() => setHovered('gui')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onPick('gui')}
        >
          <div className={styles.cardIcon} aria-hidden="true">⊞</div>
          <div className={styles.cardLabel}>GUI Mode</div>
          <div className={styles.cardDesc}>
            Desktop with widgets, draggable windows &amp; bento-style apps.
          </div>
          <div className={styles.cardHint}>
            {lastUsed === 'gui' ? '← Last used' : 'Desktop'}
          </div>
        </button>

        {/* CLI card */}
        <button
          id="pick-cli"
          className={`${styles.card} ${hovered === 'cli' ? styles.cardActive : ''}`}
          onMouseEnter={() => setHovered('cli')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onPick('cli')}
        >
          <div className={styles.cardIcon} aria-hidden="true">&gt;_</div>
          <div className={styles.cardLabel}>CLI Mode</div>
          <div className={styles.cardDesc}>
            Interactive terminal with commands, autocomplete &amp; history.
          </div>
          <div className={styles.cardHint}>
            {lastUsed === 'cli' ? '← Last used' : 'Terminal'}
          </div>
        </button>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className={styles.shortcutsHint} aria-hidden="true">
        <span className={styles.kbdGroup}>
          <span className={styles.kbd}>Ctrl</span>
          <span className={styles.kbd}>K</span>
          <span>or</span>
          <span className={styles.kbd}>`</span>
          <span>to toggle modes</span>
        </span>
      </div>

      <footer className={styles.footer}>
        <a href={profile?.links?.github || 'https://github.com/kapilthakur01'} target="_blank" rel="noopener noreferrer">GitHub</a>
        <span className={styles.footerSep} aria-hidden="true">·</span>
        <a href={profile?.links?.linkedin || 'https://linkedin.com/in/kapilthakur1'} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span className={styles.footerSep} aria-hidden="true">·</span>
        <a href={`mailto:${profile?.email || 'thakurkapil2007@gmail.com'}`}>Email</a>
      </footer>
    </div>
  );
}
