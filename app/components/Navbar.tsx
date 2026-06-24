'use client';
import { useEffect, useState } from 'react';
import { LiquidButton } from '@/components/animate-ui/components/buttons/liquid';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(8,14,26,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(1.8)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,168,75,0.18)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 0 rgba(200,168,75,0.08), 0 8px 32px rgba(0,0,0,0.35)' : 'none',
        padding: '0 48px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-16px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease, background 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Left: wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
          VYAS
        </span>
        <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#C8A84B', opacity: 0.8 }} />
        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '11px', color: '#A8B8D0', letterSpacing: '0.02em' }}>
          Legal Intelligence Protocol
        </span>
      </div>

      {/* Center: nav links */}
      <div style={{ display: 'flex', gap: '32px' }}>
        {[
          { name: 'Product', href: '/#product' },
          { name: 'Pricing', href: '/pricing' },
          { name: 'About', href: '/about' },
          { name: 'Charter', href: '/pricing#charter' },
        ].map(link => (
          <a
            key={link.name}
            href={link.href}
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: '#A8B8D0',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#EEF2F8')}
            onMouseLeave={e => (e.currentTarget.style.color = '#A8B8D0')}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Right: CTAs */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <LiquidButton variant="ghost" size="sm">Sign in</LiquidButton>
        <LiquidButton variant="default" size="sm">Request Access</LiquidButton>
      </div>
    </nav>
  );
}
