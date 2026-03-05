'use client';

import { useState } from 'react';
import Navbar       from '../components/Navbar';
import Hero         from '../components/Hero';
import PortfolioMenu from '../components/PortfolioMenu';
import AboutMe      from '../components/AboutMe';
import DiaryPage    from '../components/diary/DiaryPage';
import styles       from './page.module.css';

export default function App() {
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
              imageSrc="./profile.png"
              title="Ziary"
              // subtitle="Creative Portfolio · Writer"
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
              <span className={styles.sectionLabel}>Diary</span>
            </div>
            <DiaryPage />
          </div>
        )}

        {/* ── Music section (placeholder) ── */}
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
            <div className={styles.simplePage}>
              <div className={styles.pageContent}>
                <span className={styles.pageEmoji}>🎵</span>
                <h2 className={styles.pageTitle}>Coming Soon</h2>
                <p className={styles.pageText}>Halaman musik sedang disiapkan.</p>
              </div>
            </div>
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
                  hazenn4u@gmail.com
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

      <Navbar activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}