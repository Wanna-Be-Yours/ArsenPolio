'use client';

import { useState, useRef } from 'react';
import styles from './DiaryForm.module.css';

const MOODS = ['✨','😊','😢','😤','😴','🌙','💜','🔥','🌧️','🎵'];
const TAG_SUGGESTIONS = ['cerita','musik','mimpi','refleksi','perjalanan','inspirasi','curhat','ide'];

// Compress + convert image to base64
function compressImage(file, maxWidth = 800) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Scale down if too large
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width  = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Export as JPEG with 0.75 quality
        const base64 = canvas.toDataURL('image/jpeg', 0.75);
        resolve(base64);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function DiaryForm({ entry, password, onSave, onCancel }) {
  const isEdit = !!entry;

  const [title,     setTitle]     = useState(entry?.title     || '');
  const [content,   setContent]   = useState(entry?.content   || '');
  const [mood,      setMood]      = useState(entry?.mood      || '');
  const [pinned,    setPinned]    = useState(entry?.pinned    || false);
  const [tags,      setTags]      = useState(entry?.tags      || []);
  const [tagInput,  setTagInput]  = useState('');
  const [imageUrl,  setImageUrl]  = useState(entry?.image_url || '');
  const [uploading, setUploading] = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState('');
  const fileRef = useRef();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar.');
      return;
    }

    // Validate size (max 10MB before compression)
    if (file.size > 10 * 1024 * 1024) {
      setError('Ukuran file maksimal 10MB.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const base64 = await compressImage(file, 800);
      setImageUrl(base64);
    } catch (err) {
      setError('Gagal memproses gambar. Coba lagi.');
    } finally {
      setUploading(false);
      // Reset input so same file can be re-selected
      e.target.value = '';
    }
  };

  const addTag = (t) => {
    const clean = t.trim().toLowerCase().replace(/\s+/g, '-');
    if (clean && !tags.includes(clean)) setTags([...tags, clean]);
    setTagInput('');
  };

  const removeTag = (t) => setTags(tags.filter(x => x !== t));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Judul tidak boleh kosong.'); return; }
    setSaving(true);
    setError('');

    const payload = {
      title: title.trim(),
      content,
      tags,
      mood,
      image_url: imageUrl,
      pinned,
    };
    if (isEdit) payload.id = entry.id;

    const res = await fetch('/api/diary', {
      method: isEdit ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-diary-password': password,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Gagal menyimpan.');
      setSaving(false);
      return;
    }
    onSave(data);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>

      {/* ── Header ── */}
      <div className={styles.formHeader}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"/>
          </svg>
        </button>
        <span className={styles.formTitle}>{isEdit ? 'Edit Entri' : 'Entri Baru'}</span>
        <button type="submit" className={styles.saveBtn} disabled={saving}>
          {saving ? '...' : 'Simpan'}
        </button>
      </div>

      {/* ── Mood picker ── */}
      <div className={styles.moodRow}>
        {MOODS.map(m => (
          <button
            key={m}
            type="button"
            className={`${styles.moodBtn} ${mood === m ? styles.moodActive : ''}`}
            onClick={() => setMood(mood === m ? '' : m)}
          >{m}</button>
        ))}
      </div>

      {/* ── Title ── */}
      <input
        className={styles.titleInput}
        placeholder="Judul entri..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        maxLength={80}
      />

      {/* ── Content ── */}
      <textarea
        className={styles.contentArea}
        placeholder="Tulis isi diary kamu di sini..."
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={10}
      />

      {/* ── Image upload ── */}
      <div className={styles.imageSection}>
        {imageUrl ? (
          <div className={styles.imagePreview}>
            <img src={imageUrl} alt="preview" className={styles.previewImg} />
            <div className={styles.imageOverlay}>
              <button
                type="button"
                className={styles.changeImgBtn}
                onClick={() => fileRef.current.click()}
                disabled={uploading}
              >
                🔄 Ganti
              </button>
              <button
                type="button"
                className={styles.removeImgBtn}
                onClick={() => setImageUrl('')}
              >
                ✕ Hapus
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className={styles.uploadBtn}
            onClick={() => fileRef.current.click()}
            disabled={uploading}
          >
            {uploading ? (
              <>
                <div className={styles.uploadSpinner} />
                Memproses...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                Tambah Gambar
              </>
            )}
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleImageUpload}
        />
      </div>

      {/* ── Tags ── */}
      <div className={styles.tagsSection}>
        <div className={styles.tagsList}>
          {tags.map(t => (
            <span key={t} className={styles.tag}>
              #{t}
              <button type="button" className={styles.tagRemove} onClick={() => removeTag(t)}>✕</button>
            </span>
          ))}
        </div>
        <input
          className={styles.tagInput}
          placeholder="+ tambah tag, tekan Enter"
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); }
          }}
        />
        <div className={styles.tagSuggestions}>
          {TAG_SUGGESTIONS.filter(s => !tags.includes(s)).map(s => (
            <button key={s} type="button" className={styles.tagSuggestion} onClick={() => addTag(s)}>
              #{s}
            </button>
          ))}
        </div>
      </div>

      {/* ── Pin toggle ── */}
      <button
        type="button"
        className={`${styles.pinToggle} ${pinned ? styles.pinActive : ''}`}
        onClick={() => setPinned(!pinned)}
      >
        📌 {pinned ? 'Di-pin' : 'Pin entri ini'}
      </button>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}