'use client';

import { useEffect } from 'react';
import styles from './DiaryDetail.module.css';

export default function DiaryDetail({ entry, isAdmin, onBack, onEdit }) {
  const date = new Date(entry.created_at).toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const updated = entry.updated_at && entry.updated_at !== entry.created_at
    ? new Date(entry.updated_at).toLocaleDateString('id-ID', {
        day: 'numeric', month: 'short', year: 'numeric'
      })
    : null;

  // Lock scroll + hide navbar
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    // Hide bottom navbar while reading
    const navbar = document.querySelector('[class*="navbar"]');
    if (navbar) navbar.style.display = 'none';
    return () => {
      document.body.style.overflow = '';
      if (navbar) navbar.style.display = '';
    };
  }, []);

  return (
    <div className={styles.page}>

      {/* ── Top bar ── */}
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"/>
          </svg>
          Kembali
        </button>

        <div className={styles.pageChip}>
          HAL. {String(entry.page_number).padStart(2, '0')}
        </div>

        {isAdmin && (
          <button className={styles.editBtn} onClick={onEdit}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Edit
          </button>
        )}
      </div>

      {/* ── Scrollable body ── */}
      <div className={styles.scrollArea}>

        {/* Mood + date */}
        <div className={styles.meta}>
          {entry.mood && <span className={styles.mood}>{entry.mood}</span>}
          <div className={styles.dates}>
            <span className={styles.date}>{date}</span>
            {updated && <span className={styles.updated}>Diedit: {updated}</span>}
          </div>
          {entry.pinned && <span className={styles.pinBadge}>📌 Di-pin</span>}
        </div>

        {/* Title */}
        <h1 className={styles.title}>{entry.title}</h1>

        {/* Tags */}
        {entry.tags && entry.tags.length > 0 && (
          <div className={styles.tags}>
            {entry.tags.map(t => (
              <span key={t} className={styles.tag}>#{t}</span>
            ))}
          </div>
        )}

        {/* Image */}
        {entry.image_url && (
          <div className={styles.imageWrap}>
            <img src={entry.image_url} alt={entry.title} className={styles.image} />
          </div>
        )}

        {/* Decorative rule */}
        <div className={styles.rule}>
          <span /><span className={styles.ruleDot}>◆</span><span />
        </div>

        {/* Content */}
        <div className={styles.content}>
          {entry.content
            ? entry.content.split('\n').map((line, i) => (
                <p key={i} className={styles.paragraph}>{line || <br />}</p>
              ))
            : <p className={styles.empty}>Entri ini tidak memiliki isi.</p>
          }
        </div>

        <div style={{ height: '40px' }} />
      </div>
    </div>
  );
}