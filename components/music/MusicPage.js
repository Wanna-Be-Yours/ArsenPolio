'use client';

import { useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import MusicList   from './MusicList';
import MusicPlayer from './MusicPlayer';
import styles      from './MusicPage.module.css';

export default function MusicPage() {
  const [view, setView] = useState('list');
  const { songs, currentIndex, isPlaying, playIndex } = useAudio();

  const handleSelect = (index) => {
    playIndex(index);
    setView('player');
  };

  return (
    <div className={styles.page}>

      {/* ── Mobile tabs ── */}
      <div className={styles.tabs}>
        <button className={`${styles.tab} ${view !== 'player' ? styles.tabActive : ''}`} onClick={() => setView('list')}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
            <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
          </svg>
          Playlist
        </button>
        <button className={`${styles.tab} ${view === 'player' ? styles.tabActive : ''}`} onClick={() => setView('player')}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
          </svg>
          Sedang Putar
        </button>
      </div>

      {/* ── Layout ── */}
      <div className={styles.layout}>
        <div className={`${styles.pane} ${styles.paneList} ${view !== 'player' ? styles.paneVisible : ''}`}>
          <MusicList
            songs={songs}
            currentId={songs[currentIndex]?.id}
            isPlaying={isPlaying}
            onSelect={handleSelect}
          />
        </div>
        <div className={`${styles.pane} ${styles.panePlayer} ${view === 'player' ? styles.paneVisible : ''}`}>
          <MusicPlayer />
        </div>
      </div>

      {/* ── Mini bar (mobile, list view) ── */}
      {view !== 'player' && songs[currentIndex] && (
        <div className={styles.miniBar} onClick={() => setView('player')}>
          <div className={`${styles.miniArtWrap} ${isPlaying ? styles.miniArtSpin : ''}`}>
            <img src={songs[currentIndex].albumArtUrl} alt="" className={styles.miniArt} />
          </div>
          <div className={styles.miniInfo}>
            <p className={styles.miniTitle}>{songs[currentIndex].title}</p>
            <p className={styles.miniArtist}>{songs[currentIndex].artist}</p>
          </div>
          {isPlaying
            ? <div className={styles.miniBars}><span/><span/><span/><span/></div>
            : <div className={styles.miniPlayIcon}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>
          }
        </div>
      )}
    </div>
  );
}