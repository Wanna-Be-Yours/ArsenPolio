'use client';

import { useState, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import styles from './DiaryForm.module.css';

const MOODS = ['✨','😊','😢','😤','😴','🌙','💜','🔥','🌧️','🎵'];
const TAG_SUGGESTIONS = ['cerita','musik','mimpi','refleksi','perjalanan','inspirasi','curhat','ide'];

export default function DiaryForm({ entry, password, onSave, onCancel }) {
  const isEdit = !!entry;

  const [title,    setTitle]    = useState(entry?.title    || '');
  const [content,  setContent]  = useState(entry?.content  || '');
  const [mood,     setMood]     = useState(entry?.mood     || '');
  const [pinned,   setPinned]   = useState(entry?.pinned   || false);
  const [tags,     setTags]     = useState(entry?.tags     || []);
  const [tagInput, setTagInput] = useState('');
  const [imageUrl, setImageUrl] = useState(entry?.image_url || '');
  const [uploading, setUploading] = useState(false);
  const [saving,    setSaving]    = useState(false);
  const [error,     setError]     = useState('');
  const fileRef = useRef();

  // Upload image to Supabase Storage
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const ext  = file.name.split('.').pop();
    const path = `diary/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from('diary-images').upload(path, file);
    if (upErr) { setError('Gagal upload gambar.'); setUploading(false); return; }
    const { data } = supabase.storage.from('diary-images').getPublicUrl(path);
    setImageUrl(data.publicUrl);
    setUploading(false);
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

    const payload = { title: title.trim(), content, tags, mood, image_url: imageUrl, pinned };
    if (isEdit) payload.id = entry.id;

    const res = await fetch('/api/diary', {
      method: isEdit ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'x-diary-password': password },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) { setError(data.error || 'Gagal menyimpan.'); setSaving(false); return; }
    onSave(data);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* Header */}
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

      {/* Mood picker */}
      <div className={styles.moodRow}>
        {MOODS.map(m => (
          <button
            key={m} type="button"
            className={`${styles.moodBtn} ${mood === m ? styles.moodActive : ''}`}
            onClick={() => setMood(mood === m ? '' : m)}
          >{m}</button>
        ))}
      </div>

      {/* Title */}
      <input
        className={styles.titleInput}
        placeholder="Judul entri..."
        value={title}
        onChange={e => setTitle(e.target.value)}
        maxLength={80}
      />

      {/* Content */}
      <textarea
        className={styles.contentArea}
        placeholder="Tulis isi diary kamu di sini..."
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={10}
      />

      {/* Image */}
      <div className={styles.imageSection}>
        {imageUrl ? (
          <div className={styles.imagePreview}>
            <img src={imageUrl} alt="preview" className={styles.previewImg} />
            <button type="button" className={styles.removeImg} onClick={() => setImageUrl('')}>✕</button>
          </div>
        ) : (
          <button type="button" className={styles.uploadBtn} onClick={() => fileRef.current.click()} disabled={uploading}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            {uploading ? 'Mengupload...' : 'Tambah Gambar'}
          </button>
        )}
        <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={handleImageUpload} />
      </div>

      {/* Tags */}
      <div className={styles.tagsSection}>
        <div className={styles.tagsList}>
          {tags.map(t => (
            <span key={t} className={styles.tag}>
              #{t}
              <button type="button" className={styles.tagRemove} onClick={() => removeTag(t)}>✕</button>
            </span>
          ))}
        </div>
        <div className={styles.tagInputRow}>
          <input
            className={styles.tagInput}
            placeholder="+ tambah tag"
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); }}}
          />
        </div>
        <div className={styles.tagSuggestions}>
          {TAG_SUGGESTIONS.filter(s => !tags.includes(s)).map(s => (
            <button key={s} type="button" className={styles.tagSuggestion} onClick={() => addTag(s)}>
              #{s}
            </button>
          ))}
        </div>
      </div>

      {/* Pin toggle */}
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