'use client';

import { useState, useEffect, useCallback } from 'react';
import DiaryLogin  from './DiaryLogin';
import DiaryCard   from './DiaryCard';
import DiaryDetail from './DiaryDetail';
import DiaryForm   from './DiaryForm';
import styles      from './DiaryPage.module.css';

const ALL_TAGS = ['cerita','musik','mimpi','refleksi','perjalanan','inspirasi','curhat','ide', "her"];

export default function DiaryPage() {
  const [entries,    setEntries]    = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [search,     setSearch]     = useState('');
  const [activeTag,  setActiveTag]  = useState('');
  const [selected,   setSelected]   = useState(null); // entry for detail view
  const [formEntry,  setFormEntry]  = useState(null); // entry for edit (null = new)
  const [showForm,   setShowForm]   = useState(false);
  const [password,   setPassword]   = useState(null); // null = not logged in
  const [showLogin,  setShowLogin]  = useState(false);

  // --- Fetch entries ---
  const fetchEntries = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search)    params.set('search', search);
    if (activeTag) params.set('tag', activeTag);
    const res  = await fetch(`/api/diary?${params}`);
    const data = await res.json();
    setEntries(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [search, activeTag]);

  useEffect(() => {
    const t = setTimeout(fetchEntries, 300);
    return () => clearTimeout(t);
  }, [fetchEntries]);

  // --- Handlers ---
  const handleDelete = async (id) => {
    await fetch(`/api/diary?id=${id}`, {
      method: 'DELETE',
      headers: { 'x-diary-password': password },
    });
    fetchEntries();
  };

  const handlePin = async (entry) => {
    await fetch('/api/diary', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-diary-password': password },
      body: JSON.stringify({ ...entry, pinned: !entry.pinned }),
    });
    fetchEntries();
  };

  const handleSave = () => {
    setShowForm(false);
    setFormEntry(null);
    setSelected(null);
    fetchEntries();
  };

  const handleCardClick = (entry, action) => {
    if (action === 'edit') {
      setFormEntry(entry);
      setShowForm(true);
      setSelected(null);
    } else {
      setSelected(entry);
    }
  };

  const handleLogin = (pwd) => {
    setPassword(pwd);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setPassword(null);
  };

  const isAdmin = !!password;

  // --- Render ---
  return (
    <div className={styles.page}>

      {/* ── Top bar ── */}
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <h2 className={styles.pageTitle}>
            <span className={styles.titleEmoji}>📓</span>
            Ziary
          </h2>
          <span className={styles.entryCount}>{entries.length} entri</span>
        </div>
        <div className={styles.topRight}>
          {isAdmin ? (
            <>
              <button className={styles.newBtn} onClick={() => { setFormEntry(null); setShowForm(true); }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Tulis
              </button>
              <button className={styles.logoutBtn} onClick={handleLogout} title="Keluar">🔓</button>
            </>
          ) : (
            <button className={styles.loginBtn} onClick={() => setShowLogin(true)} title="Mode Penulis">✏️</button>
          )}
        </div>
      </div>

      {/* ── Search ── */}
      <div className={styles.searchWrap}>
        <svg className={styles.searchIcon} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          className={styles.searchInput}
          placeholder="Cari judul entri..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        {search && (
          <button className={styles.clearSearch} onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      {/* ── Tag filter ── */}
      <div className={styles.tagFilter}>
        <button
          className={`${styles.tagPill} ${!activeTag ? styles.tagPillActive : ''}`}
          onClick={() => setActiveTag('')}
        >Semua</button>
        {ALL_TAGS.map(t => (
          <button
            key={t}
            className={`${styles.tagPill} ${activeTag === t ? styles.tagPillActive : ''}`}
            onClick={() => setActiveTag(activeTag === t ? '' : t)}
          >#{t}</button>
        ))}
      </div>

      {/* ── Entries grid ── */}
      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <span>Membuka halaman...</span>
        </div>
      ) : entries.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🌙</span>
          <p>{search || activeTag ? 'Tidak ada entri yang cocok.' : 'Belum ada catatan. Mulai menulis!'}</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {entries.map((entry, i) => (
            <DiaryCard
              key={entry.id}
              entry={entry}
              index={i}
              isAdmin={isAdmin}
              onClick={(action) => handleCardClick(entry, action)}
              onDelete={handleDelete}
              onPin={handlePin}
            />
          ))}
        </div>
      )}

      {/* ── Detail sheet ── */}
      {selected && (
        <DiaryDetail
          entry={selected}
          isAdmin={isAdmin}
          onBack={() => setSelected(null)}
          onEdit={() => {
            setFormEntry(selected);
            setSelected(null);
            setShowForm(true);
          }}
        />
      )}

      {/* ── Form sheet ── */}
      {showForm && (
        <div className={styles.formBackdrop} onClick={() => setShowForm(false)}>
          <div className={styles.formSheet} onClick={e => e.stopPropagation()}>
            <div className={styles.formHandle} />
            <div className={styles.formScroll}>
              <DiaryForm
                entry={formEntry}
                password={password}
                onSave={handleSave}
                onCancel={() => { setShowForm(false); setFormEntry(null); }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── Login sheet ── */}
      {showLogin && (
        <div className={styles.formBackdrop} onClick={() => setShowLogin(false)}>
          <div className={styles.loginSheet} onClick={e => e.stopPropagation()}>
            <div className={styles.formHandle} />
            <DiaryLogin onLogin={handleLogin} />
          </div>
        </div>
      )}
    </div>
  );
}