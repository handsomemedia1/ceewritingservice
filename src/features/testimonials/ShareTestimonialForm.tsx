'use client';

import React, { startTransition, useActionState, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { submitTestimonial, type ShareState } from '@/app/testimonials/share/actions';
import { trackEvent } from '@/lib/analytics';
import {
  NAME_DISPLAY_OPTIONS,
  TESTIMONIAL_LEVELS,
  TESTIMONIAL_SERVICES,
  previewName,
  type NameDisplay,
} from './config';

const GOLD = '#C5A059';

const label: React.CSSProperties = {
  display: 'block', fontFamily: "'Space Grotesk', sans-serif", fontSize: '12px', fontWeight: 700,
  letterSpacing: '0.12em', textTransform: 'uppercase', color: '#BBBBBB', marginBottom: '8px',
};
const input: React.CSSProperties = {
  width: '100%', background: '#0A0A0A', border: '1px solid rgba(197,160,89,0.2)', color: '#EAEAEA',
  padding: '14px 16px', fontSize: '15px', fontFamily: 'Inter, sans-serif', outline: 'none', borderRadius: 0,
};
const hint: React.CSSProperties = { fontSize: '13px', color: '#777777', marginTop: '6px', lineHeight: 1.5 };
const errorText: React.CSSProperties = { fontSize: '13px', color: '#E07070', marginTop: '6px' };
const card: React.CSSProperties = {
  background: '#111111', border: '1px solid rgba(197,160,89,0.12)', padding: 'clamp(24px, 4vw, 40px)',
  display: 'flex', flexDirection: 'column', gap: '24px',
};
const grid2: React.CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' };

function SectionTitle({ step, title, note }: { step: string; title: string; note?: string }) {
  return (
    <div>
      <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.7)', marginBottom: '8px' }}>{step}</p>
      <h2 className="font-space" style={{ fontSize: '22px', fontWeight: 700, color: '#EAEAEA' }}>{title}</h2>
      {note && <p className="font-inter" style={{ ...hint, fontSize: '14px', marginTop: '8px' }}>{note}</p>}
    </div>
  );
}

function FieldError({ state, name }: { state: ShareState; name: string }) {
  const message = state.fieldErrors?.[name];
  return message ? <p role="alert" style={errorText}>{message}</p> : null;
}

/** Shrinks a photo in the browser so uploads stay small and fast. */
async function shrinkPhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.85));
  if (!blob) return file;
  return new File([blob], 'photo.webp', { type: 'image/webp' });
}

export default function ShareTestimonialForm() {
  const [state, formAction, pending] = useActionState(submitTestimonial, { ok: false });
  const [nameDisplay, setNameDisplay] = useState<NameDisplay>('initial');
  const [fullName, setFullName] = useState('');
  const [rating, setRating] = useState(5);
  const [quoteLength, setQuoteLength] = useState(0);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const photoRef = useRef<HTMLInputElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const anonymous = nameDisplay === 'anonymous';

  useEffect(() => {
    if (state.ok) trackEvent('testimonial_submitted', { name_display: nameDisplay });
    if (state.ok || state.error) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Only react to a new result from the server.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const onPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) { setPhotoPreview(null); return; }
    if (!file.type.startsWith('image/')) { setPhotoError('Choose an image file.'); e.target.value = ''; return; }
    try {
      const small = await shrinkPhoto(file);
      const dt = new DataTransfer();
      dt.items.add(small);
      e.target.files = dt.files;
      setPhotoPreview(URL.createObjectURL(small));
    } catch {
      setPhotoError('We could not read that image. Try a JPG or PNG.');
      e.target.value = '';
      setPhotoPreview(null);
    }
  };

  // Submitting manually keeps what the person typed if the server sends back an error
  // (a plain form action would reset every field).
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  };

  const clearPhoto = () => {
    if (photoRef.current) photoRef.current.value = '';
    setPhotoPreview(null);
  };

  if (state.ok) {
    return (
      <div ref={topRef} style={{ ...card, alignItems: 'flex-start', scrollMarginTop: '120px' }}>
        <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: GOLD }}>Received</p>
        <h2 className="font-space" style={{ fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 700, color: '#EAEAEA', lineHeight: 1.15 }}>
          Thank you. Your testimonial is in.
        </h2>
        <p className="font-inter" style={{ fontSize: '16px', lineHeight: 1.8, color: '#999999', maxWidth: '560px' }}>
          We check every testimonial against our records before it goes live, usually within a few days. We may message you on the email or WhatsApp number you gave to confirm it was you. Your contact details are never published.
        </p>
        <Link href="/testimonials" className="font-space" style={{ color: GOLD, fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none' }}>
          Read other testimonials →
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div ref={topRef} style={{ scrollMarginTop: '120px' }}>
        {state.error && (
          <p role="alert" className="font-inter" style={{ padding: '14px 18px', border: '1px solid rgba(224,112,112,0.4)', background: 'rgba(224,112,112,0.08)', color: '#F0A0A0', fontSize: '15px' }}>
            {state.error}
          </p>
        )}
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {/* 1. Story */}
      <section style={card}>
        <SectionTitle step="Step 1" title="Your experience" />
        <div style={grid2}>
          <div>
            <label htmlFor="service" style={label}>Service you used *</label>
            <select id="service" name="service" required defaultValue="" style={input}>
              <option value="" disabled>Choose a service</option>
              {TESTIMONIAL_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <FieldError state={state} name="service" />
          </div>
          <div>
            <span style={label} id="rating-label">Your rating *</span>
            <div role="radiogroup" aria-labelledby="rating-label" style={{ display: 'flex', gap: '6px', paddingTop: '6px' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  onClick={() => setRating(n)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', fontSize: '28px', lineHeight: 1, color: n <= rating ? GOLD : '#333333' }}
                >★</button>
              ))}
            </div>
            <input type="hidden" name="rating" value={rating} />
            <FieldError state={state} name="rating" />
          </div>
        </div>
        <div>
          <label htmlFor="headline" style={label}>Headline</label>
          <input id="headline" name="headline" maxLength={120} placeholder="e.g. My supervisor approved the proposal first time" style={input} />
        </div>
        <div>
          <label htmlFor="quote" style={label}>Your testimonial *</label>
          <textarea
            id="quote" name="quote" required minLength={30} maxLength={1500} rows={6}
            placeholder="What did you need help with, how was working with us, and what happened after?"
            onChange={(e) => setQuoteLength(e.target.value.trim().length)}
            style={{ ...input, resize: 'vertical', lineHeight: 1.6 }}
          />
          <p style={quoteLength >= 1500 ? errorText : hint}>
            {quoteLength < 30
              ? `At least 30 characters (${quoteLength}/30)`
              : quoteLength >= 1500
                ? "You have reached the 1,500-character limit, so anything longer is cut off. Please shorten it so it ends where you want."
                : `${quoteLength}/1500`}
          </p>
          <FieldError state={state} name="quote" />
        </div>
        <div>
          <label htmlFor="outcome" style={label}>Result</label>
          <input id="outcome" name="outcome" maxLength={160} placeholder="e.g. Graduated with a 2:1, defended successfully, got the scholarship" style={input} />
        </div>
      </section>

      {/* 2. Profile */}
      <section style={card}>
        <SectionTitle step="Step 2" title="About you" note="This helps readers see someone like them. It is shown with your testimonial." />
        <div style={grid2}>
          <div>
            <label htmlFor="level" style={label}>Level</label>
            <select id="level" name="level" defaultValue="" style={input}>
              <option value="">Prefer not to say</option>
              {TESTIMONIAL_LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="field_of_study" style={label}>Field of study or work</label>
            <input id="field_of_study" name="field_of_study" maxLength={100} placeholder="e.g. Public Health" style={input} />
          </div>
          <div>
            <label htmlFor="country" style={label}>Country</label>
            <input id="country" name="country" maxLength={60} placeholder="e.g. Nigeria" style={input} />
          </div>
          <div>
            <label htmlFor="institution" style={label}>Institution</label>
            <input id="institution" name="institution" maxLength={150} placeholder="e.g. University of Lagos" style={input} />
            {anonymous ? (
              <p style={hint}>Hidden because you chose to stay anonymous.</p>
            ) : (
              <label style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '10px', fontSize: '14px', color: '#AAAAAA', cursor: 'pointer' }}>
                <input type="checkbox" name="show_institution" style={{ accentColor: GOLD }} /> Show my institution publicly
              </label>
            )}
          </div>
        </div>
      </section>

      {/* 3. Name display */}
      <section style={card}>
        <SectionTitle step="Step 3" title="How your name appears" note="Many clients prefer discretion. Choose what you are comfortable with. You can ask us to change or remove it at any time." />
        <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {NAME_DISPLAY_OPTIONS.map((o) => (
            <label
              key={o.value}
              style={{
                display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '16px 18px', cursor: 'pointer',
                border: `1px solid ${nameDisplay === o.value ? GOLD : 'rgba(197,160,89,0.15)'}`,
                background: nameDisplay === o.value ? 'rgba(197,160,89,0.06)' : 'transparent',
              }}
            >
              <input
                type="radio" name="name_display" value={o.value} checked={nameDisplay === o.value}
                onChange={() => setNameDisplay(o.value)} style={{ accentColor: GOLD, marginTop: '4px' }}
              />
              <span>
                <span className="font-space" style={{ display: 'block', fontSize: '15px', fontWeight: 700, color: '#EAEAEA' }}>{o.label}</span>
                <span className="font-inter" style={{ display: 'block', fontSize: '13px', color: '#888888', marginTop: '4px' }}>{o.note}</span>
              </span>
            </label>
          ))}
        </div>
        <FieldError state={state} name="name_display" />
        <p className="font-inter" style={{ fontSize: '14px', color: '#999999' }}>
          Shown as: <strong style={{ color: GOLD }}>{previewName(fullName, nameDisplay) || '…'}</strong>
        </p>

        {!anonymous && (
          <div style={grid2}>
            <div>
              <label htmlFor="photo" style={label}>Photo (optional)</label>
              <input id="photo" ref={photoRef} type="file" name="photo" accept="image/jpeg,image/png,image/webp" onChange={onPhoto} style={{ ...input, padding: '10px' }} />
              {photoPreview && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photoPreview} alt="Your photo preview" width={56} height={56} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: '50%' }} />
                  <button type="button" onClick={clearPhoto} style={{ background: 'none', border: 'none', color: '#AAAAAA', cursor: 'pointer', textDecoration: 'underline', fontSize: '13px' }}>Remove</button>
                </div>
              )}
              {photoError && <p role="alert" style={errorText}>{photoError}</p>}
              <FieldError state={state} name="photo" />
              <p style={hint}>A clear face photo makes your testimonial more believable.</p>
            </div>
            <div>
              <label htmlFor="linkedin_url" style={label}>LinkedIn profile (optional)</label>
              <input id="linkedin_url" name="linkedin_url" type="url" inputMode="url" maxLength={200} placeholder="https://www.linkedin.com/in/your-name" style={input} />
              <FieldError state={state} name="linkedin_url" />
              <p style={hint}>Lets readers check you are a real person.</p>
            </div>
          </div>
        )}
      </section>

      {/* 4. Private verification */}
      <section style={{ ...card, borderColor: 'rgba(197,160,89,0.3)' }}>
        <SectionTitle
          step="Step 4 · Private"
          title="Verification details"
          note="Never published. We use these only to match you to a real order before marking your testimonial as verified."
        />
        <div>
          <label htmlFor="full_name" style={label}>Full name *</label>
          <input id="full_name" name="full_name" required maxLength={120} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} style={input} />
          <FieldError state={state} name="full_name" />
        </div>
        <div style={grid2}>
          <div>
            <label htmlFor="email" style={label}>Email</label>
            <input id="email" name="email" type="email" maxLength={200} autoComplete="email" style={input} />
            <FieldError state={state} name="email" />
          </div>
          <div>
            <label htmlFor="whatsapp" style={label}>WhatsApp number</label>
            <input id="whatsapp" name="whatsapp" type="tel" maxLength={25} autoComplete="tel" placeholder="+234…" style={input} />
            <FieldError state={state} name="whatsapp" />
          </div>
        </div>
        <p style={{ ...hint, marginTop: '-12px' }}>Give at least one, ideally the one you used when you worked with us.</p>
        <div style={grid2}>
          <div>
            <label htmlFor="order_ref" style={label}>Order reference</label>
            <input id="order_ref" name="order_ref" maxLength={80} placeholder="If you have one" style={input} />
          </div>
          <div>
            <label htmlFor="service_month" style={label}>When did we work together?</label>
            <input id="service_month" name="service_month" type="month" style={input} />
            <FieldError state={state} name="service_month" />
          </div>
        </div>
      </section>

      {/* Consent + submit */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.6, color: '#BBBBBB', cursor: 'pointer' }}>
          <input type="checkbox" name="consent" required style={{ accentColor: GOLD, marginTop: '4px' }} />
          <span>
            I confirm this is my genuine experience with Cee Writing, and I agree that it can be published on ceewriting.com in the way I chose above. I can ask for it to be changed or removed at any time.
          </span>
        </label>
        <FieldError state={state} name="consent" />
        <button
          type="submit" disabled={pending} className="font-space"
          style={{
            alignSelf: 'flex-start', padding: '18px 40px', background: pending ? '#7A6438' : GOLD, color: '#0A0A0A',
            border: 'none', cursor: pending ? 'wait' : 'pointer', fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase',
          }}
        >
          {pending ? 'Sending…' : 'Submit testimonial'}
        </button>
      </section>
    </form>
  );
}
