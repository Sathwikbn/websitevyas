'use client';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark-bg)', borderTop: '1px solid var(--border)', padding: '48px 80px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main footer row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '40px', alignItems: 'start', marginBottom: '40px' }}>
          {/* Left: brand */}
          <div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '20px', fontWeight: 800, color: 'var(--gold)', marginBottom: '6px', letterSpacing: '-0.02em' }}>VYAS</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A8B8D0', letterSpacing: '0.04em' }}>Legal Intelligence Protocol</div>
          </div>

          {/* Center: links */}
          <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
            {[
              { name: 'Product', href: '/#product' },
              { name: 'Pricing', href: '/pricing' },
              { name: 'About', href: '/about' },
              { name: 'Charter', href: '/pricing#charter' },
              { name: 'Contact', href: 'mailto:team@vyas.ai' },
              { name: 'Privacy', href: '#' },
            ].map(link => (
              <a
                key={link.name}
                href={link.href}
                style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 500, color: '#A8B8D0', textDecoration: 'none', transition: 'color 0.2s ease', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#EEF2F8')}
                onMouseLeave={e => (e.currentTarget.style.color = '#A8B8D0')}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right: social */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            {[
              { name: 'LinkedIn', icon: 'in' },
              { name: 'Twitter', icon: '𝕏' },
            ].map(s => (
              <a
                key={s.name}
                href="#"
                title={s.name}
                style={{
                  width: '36px', height: '36px',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '13px', fontWeight: 700,
                  color: '#A8B8D0',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--gold)'; el.style.color = 'var(--gold)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--border)'; el.style.color = '#A8B8D0'; }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#6B7280' }}>
            © 2025 Vyas Legal Intelligence. All rights reserved.
          </span>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', color: '#6B7280', fontStyle: 'italic' }}>
            Your client&apos;s data is not our training set.
          </span>
        </div>
      </div>
    </footer>
  );
}
