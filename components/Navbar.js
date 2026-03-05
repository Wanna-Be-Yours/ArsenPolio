'use client';

import { useState } from 'react';
import styles from './Navbar.module.css';

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const PortfolioIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
);

const ContactIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const navItems = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'portfolio', label: 'Portofolio', Icon: PortfolioIcon },
  { id: 'contact', label: 'Contact', Icon: ContactIcon },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        {navItems.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`${styles.navItem} ${activePage === id ? styles.active : ''}`}
            onClick={() => onNavigate(id)}
          >
            <span className={styles.iconWrap}>
              <Icon />
            </span>
            <span className={styles.label}>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}