/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

function generateStars(count = 30) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    width: `${Math.random() * 3 + 1}px`,
    height: `${Math.random() * 3 + 1}px`,
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${Math.random() * 2 + 2}s`,
  }));
}

export default function Hero({ imageSrc, title, subtitle, onClick }) {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    setStars(generateStars(30));
  }, []);

  return (
    <div className={styles.heroWrapper}>
      <div
        className={`${styles.heroAspect} ${onClick ? styles.heroClickable : ''}`}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      >
        {/* Background Image */}
        <div
          className={styles.heroBg}
          style={{
            backgroundImage: imageSrc
              ? `url(${imageSrc})`
              : 'linear-gradient(135deg, #420D48 0%, #6667AB 50%, #7B337E 100%)',
          }}
        />

        {/* Stars */}
        <div className={styles.stars}>
          {stars.map((star) => (
            <span
              key={star.id}
              className={styles.star}
              style={{
                left: star.left,
                top: star.top,
                width: star.width,
                height: star.height,
                animationDelay: star.animationDelay,
                animationDuration: star.animationDuration,
              }}
            />
          ))}
        </div>

        {/* Gradient overlay */}
        <div className={styles.overlay} />

        {/* Decorative orbs */}
        <div className={styles.orb1} />
        <div className={styles.orb2} />

        {/* Content */}
        <div className={styles.heroContent}>
          <div className={styles.moonBadge}>
            <span className={styles.moonIcon}>🌙</span>
          </div>
          {/* <h1 className={styles.heroTitle}>{title || 'Ziary'}</h1> */}
          <p className={styles.heroSubtitle}>
            {subtitle || 'About Me'}
          </p>
          <div className={styles.heroDivider}>
            <span />
            <span className={styles.diamond}>◆</span>
            <span />
          </div>

          {/* Tap hint — only shown when clickable */}
          {onClick && (
            <div className={styles.tapHint}>
              <span>Tap untuk lihat profil</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 2v10M3 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}