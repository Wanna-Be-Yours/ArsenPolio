'use client';

import styles from './PortfolioMenu.module.css';

const ZiaryIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="16" stroke="rgba(245,213,224,0.35)" strokeWidth="1.5"/>
    <circle cx="18" cy="18" r="10" stroke="rgba(245,213,224,0.2)" strokeWidth="1"/>
    <path d="M12 14h12L12 22h12" stroke="#F5D5E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const MusicIcon = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="16" stroke="rgba(245,213,224,0.25)" strokeWidth="1.5"/>
    <path d="M15 25V13l12-3v12" stroke="#F5D5E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="13" cy="25" r="2.5" stroke="#F5D5E0" strokeWidth="2"/>
    <circle cx="25" cy="22" r="2.5" stroke="#F5D5E0" strokeWidth="2"/>
  </svg>
);

export default function PortfolioMenu({ onSelectCard }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionLabel}>
        <span>Jelajahi</span>
      </div>
      <div className={styles.grid}>
        {/* Card 1 — Ziary */}
        <button
          className={`${styles.card} ${styles.cardZiary}`}
          onClick={() => onSelectCard && onSelectCard('ziary')}
        >
          <div className={styles.cardBgPattern} />
          <div className={styles.cardGlow} />

          <div className={styles.cardTop}>
            <div className={styles.iconWrap}>
              <ZiaryIcon />
            </div>
            <div className={styles.cardTag}>Portfolio</div>
          </div>

          <div className={styles.cardBottom}>
            <h2 className={styles.cardTitle}>Ziary</h2>
            <p className={styles.cardDesc}>Karya · Proyek · Visual</p>
            <div className={styles.cardArrow}>
              <span>Lihat lebih</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </button>

        {/* Card 2 — Music */}
        <button
          className={`${styles.card} ${styles.cardMusic}`}
          onClick={() => onSelectCard && onSelectCard('music')}
        >
          <div className={styles.cardBgPattern} />
          <div className={styles.cardGlow} />

          <div className={styles.cardTop}>
            <div className={styles.iconWrap}>
              <MusicIcon />
            </div>
            <div className={styles.cardTag}>Musik</div>
          </div>

          <div className={styles.cardBottom}>
            <h2 className={styles.cardTitle}>Music</h2>
            <p className={styles.cardDesc}>Lagu · Playlist · Karya</p>
            <div className={styles.cardArrow}>
              <span>Dengarkan</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}