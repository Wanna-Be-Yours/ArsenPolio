import { supabase } from '../../../lib/supabase';
import { NextResponse } from 'next/server';

const ADMIN_PASSWORD = process.env.DIARY_PASSWORD || 'ziary2024';

function checkAuth(req) {
  const auth = req.headers.get('x-diary-password');
  return auth === ADMIN_PASSWORD;
}

// GET — fetch all entries (public read)
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';
  const tag    = searchParams.get('tag')    || '';

  let query = supabase
    .from('diary_entries')
    .select('id, title, content, tags, mood, image_url, pinned, page_number, created_at, updated_at')
    .order('pinned',      { ascending: false })
    .order('page_number', { ascending: true });

  if (search) query = query.ilike('title', `%${search}%`);
  if (tag)    query = query.contains('tags', [tag]);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// POST — create new entry (auth required)
export async function POST(req) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { title, content, tags, mood, image_url, pinned } = body;

  // Auto page_number = max + 1
  const { data: last } = await supabase
    .from('diary_entries')
    .select('page_number')
    .order('page_number', { ascending: false })
    .limit(1);

  const page_number = last && last.length > 0 ? last[0].page_number + 1 : 1;

  const { data, error } = await supabase
    .from('diary_entries')
    .insert([{ title, content, tags: tags || [], mood: mood || '', image_url: image_url || '', pinned: pinned || false, page_number }])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}

// PUT — update entry (auth required)
export async function PUT(req) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const { id, title, content, tags, mood, image_url, pinned } = body;

  const { data, error } = await supabase
    .from('diary_entries')
    .update({ title, content, tags: tags || [], mood: mood || '', image_url: image_url || '', pinned: pinned || false, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// DELETE — delete entry (auth required)
export async function DELETE(req) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  const { error } = await supabase
    .from('diary_entries')
    .delete()
    .eq('id', id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}