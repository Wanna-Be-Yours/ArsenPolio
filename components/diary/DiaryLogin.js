'use client';

import { useState } from 'react';
import styles from './DiaryLogin.module.css';

export default function DiaryLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Test auth by making a POST with this password
    const res = await fetch('/api/diary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-diary-password': password },
      body: JSON.stringify({ title: '__auth_test__', content: '', tags: [], mood: '', image_url: '', pinned: false }),
    });

    if (res.status === 401) {
      setError('Password salah. Coba lagi.');
      setLoading(false);
      return;
    }

    if (res.ok) {
      // Delete the test entry we just created
      const entry = await res.json();
      await fetch(`/api/diary?id=${entry.id}`, {
        method: 'DELETE',
        headers: { 'x-diary-password': password },
      });
      onLogin(password);
    } else {
      setError('Terjadi kesalahan, coba lagi.');
    }
    setLoading(false);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.lockIcon}>🔒</div>
      <h2 className={styles.title}>Mode Penulis</h2>
      <p className={styles.sub}>Masukkan password untuk mengedit diary</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="password"
          className={styles.input}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
        />
        {error && <p className={styles.error}>{error}</p>}
        <button className={styles.btn} type="submit" disabled={loading || !password}>
          {loading ? 'Memeriksa...' : 'Masuk'}
        </button>
      </form>
    </div>
  );
}