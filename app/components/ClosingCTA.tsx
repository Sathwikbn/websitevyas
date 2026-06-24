'use client';
import { LiquidButton } from '@/components/animate-ui/components/buttons/liquid';

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const TICKER_ITEMS = [
  'LDX Format', 'Zero Hallucination', 'Clause-Level Audit Trail',
  'Case Synopsis', 'AI Associates', 'Chronology Builder',
  'Risk Analysis', 'DPDP Act Compliant', 'Human-in-the-Loop',
  'Team Workspaces', 'Vyas Marketplace', 'LDX v2.1',
];

export default function ClosingCTA() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      style={{
        background: 'var(--dark-bg)',
        padding: '120px 80px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 600px 400px at 50% 40%, rgba(200,168,75,0.055) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grain texture */}
      <div style={{
        position: 'absolute',
        top: '-50%', left: '-50%',
        width: '200%', height: '200%',
        backgroundImage: GRAIN,
        backgroundSize: '200px 200px',
        opacity: 0.04,
        pointerEvents: 'none',
        zIndex: 0,
        mixBlendMode: 'overlay' as const,
        animation: 'grain-shift 8s steps(10) infinite',
      }} />

      <div style={{
        maxWidth: '760px', margin: '0 auto',
        textAlign: 'center', position: 'relative', zIndex: 1,
        paddingBottom: '100px',
      }}>
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '24px' }}>
          EARLY ACCESS
        </div>

        {/* H2 — exact copy from extracted_text.txt */}
        <h2 style={{
          fontFamily: 'Manrope, sans-serif',
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: 800,
          color: '#FFFFFF',
          lineHeight: 1.1,
          letterSpacing: '-0.035em',
          marginBottom: '20px',
        }}>
          Your firm already has the intelligence.<br />
          <span style={{ color: 'var(--gold)' }}>Vyas just puts it to work.</span>
        </h2>

        {/* Subtext — exact copy */}
        <p style={{
          fontFamily: 'Manrope, sans-serif', fontSize: '17px',
          color: '#A8B8D0', lineHeight: 1.65,
          maxWidth: '480px', margin: '0 auto 48px',
        }}>
          Be one of the first firms to build on Vyas.
        </p>

        {/* CTAs — exact copy */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <LiquidButton variant="default">Request early access</LiquidButton>
          <LiquidButton variant="secondary">Talk to the team</LiquidButton>
        </div>
      </div>

      {/* Marquee ticker */}
      <div style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '14px 0', overflow: 'hidden',
        background: 'var(--surface)',
      }}>
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', paddingRight: '32px' }}>
              <span style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 500,
                color: '#A8B8D0', letterSpacing: '0.08em',
                textTransform: 'uppercase', whiteSpace: 'nowrap',
              }}>
                {item}
              </span>
              <span style={{ color: 'var(--gold)', opacity: 0.4 }}>·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
