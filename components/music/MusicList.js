'use client';

import styles from './MusicList.module.css';

export default function MusicList({ songs, currentId, isPlaying, onSelect }) {
  return (
    <div className={styles.wrapper}>

      <div className={styles.header}>
        <span className={styles.headerLabel}>Playlist</span>
        <span className={styles.headerCount}>{songs.length} lagu</span>
      </div>

      <div className={styles.list}>
        {songs.map((song, index) => {
          const isActive = song.id === currentId;
          return (
            <div
              key={song.id}
              className={`${styles.item} ${isActive ? styles.active : ''}`}
              onClick={() => onSelect(index)}
            >
              {/* Nomor track */}
              <div className={styles.trackNum}>
                {isActive
                  ? isPlaying
                    ? <div className={styles.bars}><span/><span/><span/><span/></div>
                    : <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  : <span className={styles.numText}>{String(index + 1).padStart(2,'0')}</span>
                }
              </div>

              {/* Album art */}
              <div className={styles.artWrap}>
                <img src={song.albumArtUrl} alt={song.title} className={styles.art} />
              </div>

              {/* Info */}
              <div className={styles.info}>
                <p className={styles.title}>{song.title}</p>
                <p className={styles.artist}>{song.artist}</p>
              </div>

              {/* Active indicator */}
              {isActive && <div className={styles.activeDot} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}