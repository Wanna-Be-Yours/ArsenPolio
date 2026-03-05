'use client';

import { useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import styles from './GlobalMiniPlayer.module.css';

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
}

export default function GlobalMiniPlayer({ onOpen }) {
  const {
    currentSong, isPlaying, progress, currentTime, duration,
    togglePlay, prev, next, seek,
  } = useAudio();

  const [expanded, setExpanded] = useState(false);

  if (!currentSong) return null;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - rect.left) / rect.width);
  };

  return (
    <div className={`${styles.bar} ${expanded ? styles.expanded : ''}`}>

      {/* Progress line at top */}
      <div className={styles.progressLine} onClick={handleSeek}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      <div className={styles.inner}>
        {/* Art + info */}
        <div className={styles.left} onClick={() => onOpen?.()}>
          <div className={`${styles.artWrap} ${isPlaying ? styles.artSpin : ''}`}>
            <img src={currentSong.albumArtUrl} alt={currentSong.title} className={styles.art} />
          </div>
          <div className={styles.info}>
            <p className={styles.title}>{currentSong.title}</p>
            <p className={styles.artist}>{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className={styles.controls}>
          <button className={styles.btn} onClick={prev}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
          </button>

          <button className={`${styles.btn} ${styles.btnPlay}`} onClick={togglePlay}>
            {isPlaying
              ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            }
          </button>

          <button className={styles.btn} onClick={next}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>

        {/* Time */}
        <span className={styles.time}>{formatTime(currentTime)}</span>
      </div>
    </div>
  );
}