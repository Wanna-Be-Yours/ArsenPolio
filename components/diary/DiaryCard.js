'use client';

import styles from './DiaryCard.module.css';

export default function DiaryCard({ entry, index, isAdmin, onClick, onDelete, onPin }) {
  const date = new Date(entry.created_at).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm(`Hapus "${entry.title}"?`)) onDelete(entry.id);
  };

  const handlePin = (e) => {
    e.stopPropagation();
    onPin(entry);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onClick('edit');
  };

  // Klik body card → buka detail
  const handleCardClick = () => {
    onClick('view');
  };

  return (
    <div
      className={`${styles.card} ${entry.pinned ? styles.pinned : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Clickable area = seluruh card KECUALI admin actions */}
      <div className={styles.clickArea} onClick={handleCardClick}>

        {/* Page number */}
        <div className={styles.pageNumber}>
          <span className={styles.pageLabel}>hal.</span>
          <span className={styles.pageNum}>{String(entry.page_number).padStart(2, '0')}</span>
        </div>

        {/* Pin badge */}
        {entry.pinned && <div className={styles.pinBadge}>📌</div>}

        {/* Body */}
        <div className={styles.body}>
          <div className={styles.topRow}>
            {entry.mood && <span className={styles.mood}>{entry.mood}</span>}
            <p className={styles.date}>{date}</p>
          </div>

          <h3 className={styles.title}>{entry.title}</h3>

          {/* Tags */}
          {entry.tags && entry.tags.length > 0 && (
            <div className={styles.tags}>
              {entry.tags.slice(0, 3).map(t => (
                <span key={t} className={styles.tag}>#{t}</span>
              ))}
              {entry.tags.length > 3 && (
                <span className={styles.tagMore}>+{entry.tags.length - 3}</span>
              )}
            </div>
          )}

          {/* Image thumbnail */}
          {entry.image_url && (
            <div className={styles.thumb}>
              <img src={entry.image_url} alt={entry.title} className={styles.thumbImg} />
            </div>
          )}

          {/* Read hint */}
          <div className={styles.readHint}>
            <span>Baca</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Admin actions — di luar clickArea agar tidak trigger buka detail */}
      {isAdmin && (
        <div className={styles.adminActions}>
          <button
            className={styles.actionBtn}
            onClick={handlePin}
            title={entry.pinned ? 'Unpin' : 'Pin'}
          >
            {entry.pinned ? '📍' : '📌'}
          </button>

          <button
            className={styles.actionBtn}
            onClick={handleEdit}
            title="Edit"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>

          <button
            className={`${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={handleDelete}
            title="Hapus"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}