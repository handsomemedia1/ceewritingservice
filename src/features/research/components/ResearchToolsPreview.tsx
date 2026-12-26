import React from 'react';
import Link from 'next/link';
import { IconTile } from '@/components/icons/Icon';

export default function ResearchToolsPreview() {
  const tools = [
    { title: 'Statistical Test Selector', desc: 'Answer three questions about your data and see which test to run.', icon: 'target' as const, href: '/tools/statistical-test-selector' },
    { title: 'CGPA to GPA Converter', desc: 'Turn a Nigerian 5.0 CGPA into an estimated 4.0 GPA for your applications.', icon: 'sigma' as const, href: '/tools/gpa-calculator' },
    { title: 'Sample Size Guide', desc: 'Work out how many people to survey with Cochran’s formula and examples.', icon: 'blueprint' as const, href: '/blog/cochran-sample-size-formula' },
  ];

  return (
    <section style={{
      padding: 'clamp(80px, 12vw, 120px) clamp(24px, 6vw, 80px)',
      background: '#0A0A0A',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(197,160,89,0.15), transparent)' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', color: '#C5A059', marginBottom: '14px' }}>
            Free Tools
          </div>
          <div className="section-divider" style={{ margin: '0 auto 24px' }} />
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(24px, 4vw, 44px)', fontWeight: 800,
            color: 'white', letterSpacing: '-0.02em', marginBottom: '14px',
          }}>
            Free research tools
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(234,234,234,0.65)', lineHeight: 1.7 }}>
            Quick answers for your project. No sign-up needed.
          </p>
        </div>

        {/* Tool cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '20px' }}>
          {tools.map((tool, idx) => (
            <Link key={idx} href={tool.href} style={{ display: 'block', textDecoration: 'none',
              padding: '36px 32px', borderRadius: '20px', position: 'relative', overflow: 'hidden',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(197,160,89,0.15)',
            }}>
              <div style={{ marginBottom: '20px' }}><IconTile name={tool.icon} size={48} /></div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif", fontSize: '18px', fontWeight: 700,
                color: 'rgba(234,234,234,0.7)', marginBottom: '12px',
              }}>
                {tool.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(234,234,234,0.65)', lineHeight: 1.7 }}>
                {tool.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
