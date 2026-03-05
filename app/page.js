'use client';

import { useState } from 'react';
import Navbar       from '../components/Navbar';
import Hero         from '../components/Hero';
import PortfolioMenu from '../components/PortfolioMenu';
import AboutMe      from '../components/AboutMe';
import DiaryPage    from '../components/diary/DiaryPage';
import MusicPage          from '../components/music/MusicPage';
import GlobalMiniPlayer   from '../components/music/GlobalMiniPlayer';
import { useAudio }       from '../context/AudioContext';
import styles       from './page.module.css';

export default function App() {
  const { currentSong } = useAudio();
  const [activePage, setActivePage] = useState('portfolio');
  const [activeSection, setActiveSection] = useState(null); // 'ziary' | 'music' | null
  const [showAbout, setShowAbout] = useState(false);

  const handleNavigate = (page) => {
    setActivePage(page);
    setActiveSection(null);
    setShowAbout(false);
  };

  const handleSelectCard = (card) => {
    setActiveSection(card);
  };

  return (
    <div className={styles.root}>
      <main className={styles.main}>

        {/* ── Portfolio home ── */}
        {activePage === 'portfolio' && !activeSection && (
          <div className={styles.portfolioPage}>
            <Hero
              imageSrc="img/menuprof.png"
              title="Ziary"
              subtitle=""
              onClick={() => setShowAbout(true)}
            />
            <PortfolioMenu onSelectCard={handleSelectCard} />
          </div>
        )}

        {/* ── Ziary Diary section ── */}
        {activePage === 'portfolio' && activeSection === 'ziary' && (
          <div className={styles.sectionPage}>
            <div className={styles.sectionTopBar}>
              <button className={styles.sectionBack} onClick={() => setActiveSection(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6"/>
                </svg>
                Portofolio
              </button>
              <span className={styles.sectionLabel}>Ziary</span>
            </div>
            <DiaryPage />
          </div>
        )}

        {/* ── Music section ── */}
        {activePage === 'portfolio' && activeSection === 'music' && (
          <div className={styles.sectionPage}>
            <div className={styles.sectionTopBar}>
              <button className={styles.sectionBack} onClick={() => setActiveSection(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M11 6l-6 6 6 6"/>
                </svg>
                Portofolio
              </button>
              <span className={styles.sectionLabel}>Music</span>
            </div>
            <MusicPage />
          </div>
        )}

        {/* ── Home ── */}
        {activePage === 'home' && (
          <div className={styles.simplePage}>
            <div className={styles.pageContent}>
              <span className={styles.pageEmoji}>🌙</span>
              <h2 className={styles.pageTitle}>Selamat Datang</h2>
              <p className={styles.pageText}>Kembali ke Portofolio untuk melihat karya.</p>
            </div>
          </div>
        )}

        {/* ── Contact ── */}
        {activePage === 'contact' && (
          <div className={styles.simplePage}>
            <div className={styles.pageContent}>
              <span className={styles.pageEmoji}>✉️</span>
              <h2 className={styles.pageTitle}>Kontak</h2>
              <p className={styles.pageText}>
                Punya pertanyaan atau kolaborasi?<br />
                Hubungi lewat email atau sosial media.
              </p>
              <div className={styles.contactLinks}>
                <a href="mailto:hazenn4u@gmail.com" className={styles.contactBtn}>
                  Send Email to Zenn
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* About Me overlay */}
      {showAbout && (
        <AboutMe onBack={() => setShowAbout(false)} />
      )}

      {/* Global mini player — visible on all pages when music is loaded */}
      <GlobalMiniPlayer onOpen={() => { setActivePage('portfolio'); setActiveSection('music'); }} />

      <Navbar activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}