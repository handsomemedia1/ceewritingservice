import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareTestimonialForm from '@/features/testimonials/ShareTestimonialForm';

export const metadata: Metadata = {
  title: 'Share Your Testimonial | Cee Writing',
  description: 'Worked with Cee Writing? Share your experience. Stay anonymous or use your name; your contact details are only used to verify you and are never published.',
  alternates: { canonical: 'https://ceewriting.com/testimonials/share' },
  robots: { index: false, follow: true },
};

const PROMISES = [
  { title: 'You choose your name', body: 'Full name, first name and initial, or fully anonymous.' },
  { title: 'Contact details stay private', body: 'Used only to confirm you were a client. Never shown.' },
  { title: 'Nothing goes live unchecked', body: 'We verify every testimonial before publishing it.' },
  { title: 'Change your mind any time', body: 'Message us and we will edit or remove it.' },
];

export default function ShareTestimonialPage() {
  return (
    <main style={{ backgroundColor: '#0A0A0A', minHeight: '100vh' }}>
      <Navbar />
      <section style={{ paddingTop: '150px', paddingBottom: '100px', paddingLeft: 'clamp(20px, 6vw, 100px)', paddingRight: 'clamp(20px, 6vw, 100px)' }}>
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Testimonials', href: '/testimonials' }, { label: 'Share yours', href: '/testimonials/share' }]} />
          <p className="font-space" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(197,160,89,0.7)', margin: '24px 0 20px' }}>
            Share your experience
          </p>
          <h1 className="font-space" style={{ fontSize: 'clamp(34px, 5.5vw, 64px)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.02em', color: '#EAEAEA', marginBottom: '20px' }}>
            Your story helps the next student <span style={{ color: '#C5A059' }}>decide with confidence.</span>
          </h1>
          <p className="font-inter" style={{ fontSize: '17px', lineHeight: 1.8, color: '#888888', fontWeight: 300, maxWidth: '640px', marginBottom: '40px' }}>
            It takes about three minutes. We know academic work is personal, so you decide exactly how you appear.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1px', background: 'rgba(197,160,89,0.12)', border: '1px solid rgba(197,160,89,0.12)', marginBottom: '48px' }}>
            {PROMISES.map((p) => (
              <div key={p.title} style={{ background: '#0D0D0D', padding: '20px' }}>
                <p className="font-space" style={{ fontSize: '14px', fontWeight: 700, color: '#EAEAEA', marginBottom: '6px' }}>{p.title}</p>
                <p className="font-inter" style={{ fontSize: '13px', lineHeight: 1.6, color: '#888888' }}>{p.body}</p>
              </div>
            ))}
          </div>

          <ShareTestimonialForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
