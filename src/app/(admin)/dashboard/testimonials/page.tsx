'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { PHOTO_BUCKET, levelLabel, monthLabel, previewName, photoUrl, type NameDisplay } from '@/features/testimonials/config';
import { refreshPublicTestimonials } from './actions';

type Status = 'pending' | 'approved' | 'rejected';

type Row = {
  id: string;
  created_at: string;
  full_name: string;
  email: string | null;
  whatsapp: string | null;
  order_ref: string | null;
  service_month: string | null;
  name_display: NameDisplay;
  level: string | null;
  field_of_study: string | null;
  country: string | null;
  institution: string | null;
  show_institution: boolean;
  service: string;
  rating: number;
  headline: string | null;
  quote: string;
  outcome: string | null;
  photo_path: string | null;
  linkedin_url: string | null;
  status: Status;
  verified: boolean;
  featured: boolean;
  admin_note: string | null;
  approved_at: string | null;
};

const TABS: Status[] = ['pending', 'approved', 'rejected'];

const btn = (bg: string, color = 'var(--bg-main)'): React.CSSProperties => ({
  background: bg, color, border: '1px solid var(--border)', padding: '8px 14px', borderRadius: '6px',
  cursor: 'pointer', fontWeight: 600, fontSize: '13px', fontFamily: "'Space Grotesk', sans-serif",
});

export default function TestimonialsManagerPage() {
  const supabase = createClient();
  const [rows, setRows] = useState<Row[]>([]);
  const [tab, setTab] = useState<Status>('pending');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    if (error) setError(error.message.includes('does not exist') ? 'The testimonials table is missing. Run supabase/migrations/20261210_testimonials.sql in the Supabase SQL Editor.' : error.message);
    else { setRows((data ?? []) as Row[]); setError(null); }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { load(); }, [load]);

  const update = async (row: Row, patch: Partial<Row>) => {
    setBusyId(row.id);
    const { error } = await supabase.from('testimonials').update(patch).eq('id', row.id);
    if (error) alert(`Could not save: ${error.message}`);
    else {
      setRows((all) => all.map((r) => (r.id === row.id ? { ...r, ...patch } : r)));
      if (row.status === 'approved' || patch.status === 'approved') await refreshPublicTestimonials();
    }
    setBusyId(null);
  };

  const remove = async (row: Row) => {
    if (!confirm(`Permanently delete the testimonial from ${row.full_name}? This cannot be undone.`)) return;
    setBusyId(row.id);
    if (row.photo_path) await supabase.storage.from(PHOTO_BUCKET).remove([row.photo_path]);
    const { error } = await supabase.from('testimonials').delete().eq('id', row.id);
    if (error) alert(`Could not delete: ${error.message}`);
    else {
      setRows((all) => all.filter((r) => r.id !== row.id));
      if (row.status === 'approved') await refreshPublicTestimonials();
    }
    setBusyId(null);
  };

  const visible = rows.filter((r) => r.status === tab);
  const count = (s: Status) => rows.filter((r) => r.status === s).length;

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '24px', color: 'var(--bg-main)' }}>Testimonials</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px', maxWidth: '720px' }}>
          Check each submission against your orders or chats. Mark it verified only when you have confirmed the person is a real client. Contact details and order references are never shown publicly.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} style={btn(tab === t ? 'var(--gold)' : 'transparent', tab === t ? 'var(--bg-main)' : 'var(--text-muted)')}>
            {t[0].toUpperCase() + t.slice(1)} ({count(t)})
          </button>
        ))}
      </div>

      {error && <p style={{ color: '#c0392b', marginBottom: '16px' }}>{error}</p>}
      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading…</p>
      ) : visible.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No {tab} testimonials.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {visible.map((r) => (
            <article key={r.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '20px', opacity: busyId === r.id ? 0.6 : 1 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between' }}>
                <div style={{ flex: '1 1 min(100%, 420px)', minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
                    {r.photo_path && r.name_display !== 'anonymous' && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photoUrl(r.photo_path)} alt="" width={48} height={48} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }} />
                    )}
                    <div>
                      <strong style={{ color: 'var(--bg-main)' }}>Public name: {previewName(r.full_name, r.name_display)}</strong>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                        {r.service} · {'★'.repeat(r.rating)} · {[levelLabel(r.level), r.field_of_study, r.country].filter(Boolean).join(', ') || 'No profile'}
                      </div>
                    </div>
                  </div>
                  {r.headline && <p style={{ fontWeight: 600, color: 'var(--bg-main)', marginBottom: '6px' }}>{r.headline}</p>}
                  <p style={{ color: 'var(--bg-main)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{r.quote}</p>
                  {r.outcome && <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Result: {r.outcome}</p>}
                  <p style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                    Institution: {r.institution || 'none'} {r.institution && (r.show_institution && r.name_display !== 'anonymous' ? '(shown)' : '(hidden)')}
                    {r.linkedin_url && r.name_display !== 'anonymous' && <> · <a href={r.linkedin_url} target="_blank" rel="noopener noreferrer nofollow" style={{ color: 'var(--gold)' }}>LinkedIn</a></>}
                  </p>
                </div>

                <div style={{ flex: '0 1 300px', fontSize: '13px', color: 'var(--text-muted)', borderLeft: '1px solid var(--border)', paddingLeft: '16px' }}>
                  <p style={{ fontWeight: 700, color: 'var(--bg-main)', marginBottom: '6px' }}>Private (verification)</p>
                  <p>Name: {r.full_name}</p>
                  {r.email && <p>Email: <a href={`mailto:${r.email}`} style={{ color: 'var(--gold)' }}>{r.email}</a></p>}
                  {r.whatsapp && <p>WhatsApp: <a href={`https://wa.me/${r.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>{r.whatsapp}</a></p>}
                  <p>Order ref: {r.order_ref || 'none'}</p>
                  <p>Worked together: {monthLabel(r.service_month) || 'not given'}</p>
                  <p>Display choice: {r.name_display}</p>
                  <p>Submitted: {new Date(r.created_at).toLocaleString()}</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                <label style={{ display: 'flex', gap: '6px', alignItems: 'center', fontSize: '13px', color: 'var(--bg-main)', marginRight: '8px' }}>
                  <input type="checkbox" checked={r.verified} disabled={busyId === r.id} onChange={(e) => update(r, { verified: e.target.checked })} />
                  Verified client
                </label>
                <label style={{ display: 'flex', gap: '6px', alignItems: 'center', fontSize: '13px', color: 'var(--bg-main)', marginRight: '8px' }}>
                  <input type="checkbox" checked={r.featured} disabled={busyId === r.id} onChange={(e) => update(r, { featured: e.target.checked })} />
                  Featured
                </label>
                {r.status !== 'approved' && (
                  <button disabled={busyId === r.id} onClick={() => update(r, { status: 'approved', approved_at: new Date().toISOString() })} style={btn('#27ae60', '#fff')}>Approve</button>
                )}
                {r.status !== 'rejected' && (
                  <button disabled={busyId === r.id} onClick={() => update(r, { status: 'rejected' })} style={btn('transparent', 'var(--text-muted)')}>
                    {r.status === 'approved' ? 'Unpublish' : 'Reject'}
                  </button>
                )}
                {r.status === 'rejected' && (
                  <button disabled={busyId === r.id} onClick={() => update(r, { status: 'pending' })} style={btn('transparent', 'var(--text-muted)')}>Move to pending</button>
                )}
                <button disabled={busyId === r.id} onClick={() => remove(r)} style={{ ...btn('transparent', '#c0392b'), marginLeft: 'auto' }}>Delete</button>
              </div>
              <input
                defaultValue={r.admin_note ?? ''}
                placeholder="Private note, e.g. matched to order #123 on WhatsApp"
                onBlur={(e) => { const v = e.target.value.trim() || null; if (v !== r.admin_note) update(r, { admin_note: v }); }}
                style={{ marginTop: '12px', width: '100%', padding: '8px 12px', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '13px', background: 'transparent', color: 'var(--bg-main)' }}
              />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
