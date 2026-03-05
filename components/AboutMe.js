'use client';

import { useEffect } from 'react';
import styles from './AboutMe.module.css';

const skills = [
  { label: 'Musician', level: 10 },
  { label: 'Writer', level: 20 },
  { label: 'Magician', level: 20 },
  { label: 'Programming', level: 20 },
  { label: 'Gaming', level: 70 },
  { label: 'Logic', level: 90 },
  { label: 'Crochet', level: 20 },
  { label: 'Sastra', level: 40 },
  { label: 'Agama', level: 50 },
];

const socials = [
  {
    name: 'Instagram',
    handle: '@clovvnz_',
    href: 'https://instagram.com/clovvnz_',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'Second Instagram',
    handle: '@zennrch',
    href: 'https://instagram.com/zennrch',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'Spotify',
    handle: 'Spotify Album',
    href: 'https://open.spotify.com/playlist/4KsgSuYAVFzaBo69XvX1bv?si=8bd2736d4ca74662&pt=b60cf61f21a65bff6bda8a9949d39254',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 11.5c2.5-1 5.5-1 8 0M7 14.5c3-1.2 7-1.2 10 0M9 17.5c1.8-.7 4.2-.7 6 0"/>
      </svg>
    ),
  },
  {
    name: 'Discord',
    handle: 'Dicord Server',
    href: 'https://discord.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'Mail Me',
    href: 'mailto:hazenn4u@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
  },
];

export default function AboutMe({ onBack }) {
  // Lock body scroll while AboutMe is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className={styles.backdrop} onClick={onBack}>
      <div
        className={styles.sheet}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className={styles.handle} />

        {/* Back button */}
        <button className={styles.backBtn} onClick={onBack} aria-label="Kembali">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"/>
          </svg>
          <span>Kembali</span>
        </button>

        {/* Scrollable content */}
        <div className={styles.scrollArea}>

          {/* Avatar + Name */}
          <div className={styles.profileHeader}>
            <div className={styles.avatarRing}>
              <div className={styles.avatar}>
                <img
                  src="/img/profile.png"
                  alt="Avatar"
                  className={styles.avatarImg}
                  onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }}
                />
                <span className={styles.avatarEmoji} style={{display:'none'}}>🌙</span>
              </div>
            </div>
            <div className={styles.profileInfo}>
              <h1 className={styles.name}>Zennrch</h1>
              <p className={styles.tagline}>Writer · Magician</p>
              <div className={styles.locationRow}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
                <span>Indonesia</span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className={styles.divider} />

          {/* Bio */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionDot} />
              Tentang Saya
            </h2>
            <p className={styles.bio}>
              Oh hai, singkatnya saya adalah seseorang yang tidak tahu akan arah tujuan mana yang akan saya ambil, saya masih tidak tahu diri saya siapa? manusia dengan berbagai nama, keahlian, dll
            </p>
            <p className={styles.bio}>
              akhir akhir ini lagi suka sastra aja
            </p>
          </section>

          {/* Skills */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionDot} />
              Keahlian
            </h2>
            <div className={styles.skillList}>
              {skills.map((skill) => (
                <div key={skill.label} className={styles.skillItem}>
                  <div className={styles.skillMeta}>
                    <span className={styles.skillLabel}>{skill.label}</span>
                    <span className={styles.skillPct}>{skill.level}%</span>
                  </div>
                  <div className={styles.skillTrack}>
                    <div
                      className={styles.skillBar}
                      style={{ '--target-width': `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stats */}
          <section className={styles.section}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statNum}>17</span>
                <span className={styles.statLabel}>Tahun</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNum}></span>
                <span className={styles.statLabel}>Project</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNum}></span>
                <span className={styles.statLabel}>Ntah</span>
              </div>
            </div>
          </section>

          {/* Socials */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionDot} />
              Temukan Saya
            </h2>
            <div className={styles.socialList}>
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialItem}
                >
                  <div className={styles.socialIcon}>{s.icon}</div>
                  <div className={styles.socialText}>
                    <span className={styles.socialName}>{s.name}</span>
                    <span className={styles.socialHandle}>{s.handle}</span>
                  </div>
                  <svg className={styles.socialArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </a>
              ))}
            </div>
          </section>

          {/* Bottom padding for navbar */}
          <div style={{ height: '24px' }} />
        </div>
      </div>
    </div>
  );
}