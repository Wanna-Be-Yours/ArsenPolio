'use client';

import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { songs } from '../components/music/MusicData';

const AudioCtx = createContext(null);

export function AudioProvider({ children }) {
  const audioRef      = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying,    setIsPlaying]    = useState(false);
  const [progress,     setProgress]     = useState(0);
  const [currentTime,  setCurrentTime]  = useState(0);
  const [duration,     setDuration]     = useState(0);
  const [volume,       setVolume]       = useState(0.8);
  const [speed,        setSpeed]        = useState(1);
  const [shuffle,      setShuffle]      = useState(false);
  const [repeat,       setRepeat]       = useState(0);
  const [activeLyric,  setActiveLyric]  = useState(-1);

  const currentSong = songs[currentIndex];

  // Load song when index changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    const wasPlaying = isPlaying;
    audio.src = currentSong.audioSrc;
    audio.volume = volume;
    audio.playbackRate = speed;
    audio.load();
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setActiveLyric(-1);
    if (wasPlaying) {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const play = useCallback(() => {
    audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pause(); else play();
  }, [isPlaying, play, pause]);

  const playIndex = useCallback((index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  }, []);

  const prev = useCallback(() => {
    setCurrentIndex(i => (i - 1 + songs.length) % songs.length);
  }, []);

  const next = useCallback(() => {
    if (shuffle) {
      let r;
      do { r = Math.floor(Math.random() * songs.length); } while (r === currentIndex && songs.length > 1);
      setCurrentIndex(r);
    } else {
      setCurrentIndex(i => (i + 1) % songs.length);
    }
  }, [shuffle, currentIndex]);

  const seek = useCallback((ratio) => {
    const audio = audioRef.current;
    if (!audio?.duration) return;
    audio.currentTime = ratio * audio.duration;
  }, []);

  const changeVolume = useCallback((v) => {
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  const changeSpeed = useCallback((s) => {
    setSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  }, []);

  const cycleRepeat = useCallback(() => setRepeat(r => (r + 1) % 3), []);

  // Time update handler
  const handleTimeUpdate = useCallback(() => {
    const audio = audioRef.current;
    if (!audio?.duration) return;
    const ct = audio.currentTime;
    setCurrentTime(ct);
    setProgress((ct / audio.duration) * 100);
    if (currentSong?.lyrics) {
      let active = -1;
      for (let i = currentSong.lyrics.length - 1; i >= 0; i--) {
        if (ct >= currentSong.lyrics[i].time) { active = i; break; }
      }
      setActiveLyric(active);
    }
  }, [currentSong]);

  const handleEnded = useCallback(() => {
    setIsPlaying(false);
    if (repeat === 1) {
      if (audioRef.current) { audioRef.current.currentTime = 0; audioRef.current.play().then(() => setIsPlaying(true)); }
    } else {
      next();
      setIsPlaying(true);
    }
  }, [repeat, next]);

  const handleLoadedMetadata = useCallback(() => {
    setDuration(audioRef.current?.duration || 0);
  }, []);

  return (
    <AudioCtx.Provider value={{
      // State
      songs, currentSong, currentIndex, isPlaying,
      progress, currentTime, duration,
      volume, speed, shuffle, repeat, activeLyric,
      // Actions
      play, pause, togglePlay, playIndex, prev, next,
      seek, changeVolume, changeSpeed,
      setShuffle, cycleRepeat,
    }}>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}