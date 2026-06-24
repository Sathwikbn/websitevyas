'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export type LiquidButtonProps = {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'secondary' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  style?: React.CSSProperties;
};

const VARIANTS: Record<string, { bg: string; text: string; textHover: string; blob: string; border: string }> = {
  default: {
    bg: 'var(--gold)',
    text: 'var(--dark-bg)',
    textHover: 'var(--gold)',
    blob: '#040911',
    border: 'var(--gold)',
  },
  outline: {
    bg: 'transparent',
    text: '#EEF2F8',
    textHover: '#EEF2F8',
    blob: 'rgba(255,255,255,0.12)',
    border: 'rgba(255,255,255,0.22)',
  },
  secondary: {
    bg: 'transparent',
    text: '#A8B8D0',
    textHover: '#EEF2F8',
    blob: 'rgba(255,255,255,0.09)',
    border: 'rgba(255,255,255,0.14)',
  },
  ghost: {
    bg: 'transparent',
    text: '#A8B8D0',
    textHover: '#EEF2F8',
    blob: 'rgba(200,168,75,0.08)',
    border: 'transparent',
  },
};

const SIZES: Record<string, { padding: string; fontSize: string; borderRadius: string }> = {
  default: { padding: '13px 28px', fontSize: '13px', borderRadius: '8px' },
  sm:      { padding: '8px 18px',  fontSize: '12px', borderRadius: '7px' },
  lg:      { padding: '16px 40px', fontSize: '15px', borderRadius: '10px' },
  icon:    { padding: '10px',      fontSize: '14px', borderRadius: '8px' },
};

export function LiquidButton({
  children,
  variant = 'default',
  size = 'default',
  onClick,
  type = 'button',
  className = '',
  style,
}: LiquidButtonProps) {
  const v = VARIANTS[variant] ?? VARIANTS.default;
  const s = SIZES[size] ?? SIZES.default;

  const [hovered, setHovered] = useState(false);
  const [blob, setBlob] = useState({ x: 50, y: 50 });

  const isInverting = variant === 'default';

  return (
    <button
      type={type}
      onClick={onClick}
      className={className}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setBlob({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        fontFamily: 'Manrope, sans-serif',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        background: v.bg,
        border: `1px solid ${v.border}`,
        color: isInverting
          ? (hovered ? v.textHover : v.text)
          : (hovered ? v.textHover : v.text),
        transition: isInverting
          ? `color ${hovered ? '0.18s ease 0s' : '0.15s ease 0.22s'}`
          : 'color 0.25s ease',
        ...s,
        ...style,
      }}
    >
      {/* Liquid blob */}
      <motion.span
        aria-hidden
        style={{
          position: 'absolute',
          left: `${blob.x}%`,
          top: `${blob.y}%`,
          width: '520px',
          height: '520px',
          marginLeft: '-260px',
          marginTop: '-260px',
          borderRadius: '50%',
          background: v.blob,
          pointerEvents: 'none',
          zIndex: 0,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: hovered ? 1 : 0,
          opacity: hovered ? 1 : 0,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 180, damping: 22 },
          opacity: { duration: hovered ? 0.08 : 0.28 },
        }}
      />

      {/* Content */}
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </button>
  );
}
