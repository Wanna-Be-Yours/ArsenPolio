'use client';

import { useRef, useEffect } from 'react';
import { useAudio } from '../../context/AudioContext';
import styles from './MusicPlayer.module.css';

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
}

export default function MusicPlayer() {
  const lyricsRef = useRef(null);
  const {
    currentSong, isPlaying, progress, currentTime, duration,
    volume, speed, shuffle, repeat, activeLyric,
    togglePlay, prev, next, seek,
    changeVolume, changeSpeed, setShuffle, cycleRepeat,
  } = useAudio();

  // Auto-scroll lirik
  useEffect(() => {
    if (!lyricsRef.current || activeLyric < 0) return;
    const lines = lyricsRef.current.querySelectorAll('[data-lyric]');
    lines[activeLyric]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [activeLyric]);

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seek(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
  };

  return (
    <div className={styles.player}>

      {/* ── Album Art ── */}
      <div className={`${styles.artWrap} ${isPlaying ? styles.artPlaying : ''}`}>
        <img
          src={currentSong?.albumArtUrl || 'https://placehold.co/160x160/210635/F5D5E0?text=♪'}
          alt={currentSong?.title}
          className={styles.art}
        />
        <div className={styles.artRing} />
        <div className={styles.artGlow} />
      </div>

      {/* ── Track info ── */}
      <div className={styles.trackInfo}>
        <h2 className={styles.trackTitle}>{currentSong?.title || '—'}</h2>
        <p className={styles.trackArtist}>{currentSong?.artist || '—'}</p>
        {currentSong?.album && <p className={styles.trackAlbum}>{currentSong.album}</p>}
      </div>

      {/* ── Progress ── */}
      <div className={styles.progressSection}>
        <div className={styles.progressTrack} onClick={handleSeek}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          <div className={styles.progressThumb} style={{ left: `calc(${progress}% - 6px)` }} />
        </div>
        <div className={styles.timeRow}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* ── Main controls ── */}
      <div className={styles.mainControls}>
        <button className={`${styles.ctrlBtn} ${styles.ctrlSmall} ${shuffle ? styles.ctrlActive : ''}`} onClick={() => setShuffle(v => !v)}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
          </svg>
        </button>

        <button className={`${styles.ctrlBtn} ${styles.ctrlMid}`} onClick={prev}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>
        </button>

        <button className={`${styles.ctrlBtn} ${styles.ctrlPlay}`} onClick={togglePlay}>
          {isPlaying
            ? <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          }
        </button>

        <button className={`${styles.ctrlBtn} ${styles.ctrlMid}`} onClick={next}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>

        <button className={`${styles.ctrlBtn} ${styles.ctrlSmall} ${repeat > 0 ? styles.ctrlActive : ''}`} onClick={cycleRepeat}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
          {repeat === 1 && <span className={styles.repeatOne}>1</span>}
        </button>
      </div>

      {/* ── Secondary controls ── */}
      <div className={styles.secondaryControls}>
        <div className={styles.sliderRow}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
          <input type="range" min="0" max="1" step="0.01" value={volume}
            onChange={e => changeVolume(parseFloat(e.target.value))} className={styles.slider}/>
          <span className={styles.sliderLabel}>{Math.round(volume * 100)}%</span>
        </div>
        <div className={styles.sliderRow}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          <input type="range" min="0.5" max="2" step="0.25" value={speed}
            onChange={e => changeSpeed(parseFloat(e.target.value))} className={styles.slider}/>
          <span className={styles.sliderLabel}>{speed.toFixed(2)}x</span>
        </div>
      </div>

      {/* ── Lyrics ── */}
      {currentSong?.lyrics?.length > 0 && (
        <div className={styles.lyricsBox} ref={lyricsRef}>
          {currentSong.lyrics.map((line, i) => (
            <span
              key={i} data-lyric={i}
              className={`${styles.lyricLine} ${activeLyric === i ? styles.lyricActive : ''} ${activeLyric > i ? styles.lyricPast : ''}`}
            >{line.text}</span>
          ))}
        </div>
      )}
    </div>
  );
}