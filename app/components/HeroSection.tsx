'use client';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { LiquidButton } from '@/components/animate-ui/components/buttons/liquid';

/* ── data ──────────────────────────────────────────────────────────── */
const QUERY = 'query("Change of Control")';

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const chaosFiles = [
  { name: 'Contract_FINAL_v3_FINAL.pdf', ext: 'PDF', c: '#C0392B', warn: true },
  { name: 'Contract_FINAL_v4_EDITED.pdf', ext: 'PDF', c: '#C0392B', warn: true },
  { name: 'Board_Resolution_v2.pdf', ext: 'PDF', c: '#C0392B', warn: false },
  { name: 'Notes_Edit2_REVISED.docx', ext: 'DOC', c: '#2A4A8A', warn: false },
  { name: 'Notes_FINAL_use_this.docx', ext: 'DOC', c: '#2A4A8A', warn: true },
  { name: 'FWD: FWD: RE: Arcadia.eml', ext: 'EML', c: '#2D7D52', warn: false },
  { name: 'WhatsApp_Export (2).txt', ext: 'TXT', c: '#8C96A8', warn: false },
  { name: 'which_is_final??.txt', ext: '???', c: '#C8841A', warn: true },
];

const afterResults = [
  { clause: '§12.4', title: 'Change of Control', risk: 'HIGH', rC: '#C0392B', rBg: 'rgba(192,57,43,0.12)' },
  { clause: '§19.2', title: 'Drag-Along Rights', risk: 'HIGH', rC: '#C0392B', rBg: 'rgba(192,57,43,0.12)' },
  { clause: '§24.1', title: 'Assignment Clause', risk: 'CLEAR', rC: '#2D7D52', rBg: 'rgba(45,125,82,0.1)' },
];

/* ── component ─────────────────────────────────────────────────────── */
export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const copyContainerRef = useRef<HTMLDivElement>(null);
  const statueContainerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  /* query animation state */
  const [typedN, setTypedN] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [shownR, setShownR] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      const sy = window.scrollY;
      const isMobile = window.innerWidth < 1024;

      // 1. Eased faster fade-out for left column copy (fades out completely by 250px)
      const rawTextProgress = Math.min(Math.max(sy / 250, 0), 1);
      const textProgress = rawTextProgress * rawTextProgress; // Quad ease-in

      if (copyContainerRef.current) {
        copyContainerRef.current.style.opacity = String(1 - textProgress);
        copyContainerRef.current.style.transform = `translate3d(${-textProgress * 150}px, 0, 0)`;
      }

      // 2. Smooth cubic ease-in-out progress for statue morphing (0 to 500px)
      const rawMorphProgress = Math.min(Math.max(sy / 500, 0), 1);
      const morphProgress = rawMorphProgress < 0.5
        ? 4 * rawMorphProgress * rawMorphProgress * rawMorphProgress
        : 1 - Math.pow(-2 * rawMorphProgress + 2, 3) / 2;

      if (statueContainerRef.current) {
        const tx = isMobile ? 0 : -morphProgress * 25; // Translate X in vw to center it
        const ty = isMobile ? morphProgress * 100 : morphProgress * 40; // Translate Y in px

        // Dynamic scale calculation to match centered canvas statue height (100vh)
        const windowHeight = window.innerHeight || 800;
        const heroStatueHeight = Math.min(560, windowHeight * 0.6);
        const targetScale = windowHeight / heroStatueHeight;
        
        // Clamp scale to a natural range
        const maxScale = Math.min(Math.max(targetScale, 1.4), 2.2);
        const scale = 1 + morphProgress * (maxScale - 1);
        
        // Fade out earlier (complete by progress = 0.75) to prevent double-exposure overlay
        const opacity = Math.max(0, 1 - morphProgress / 0.75);

        statueContainerRef.current.style.transform = isMobile
          ? `translate3d(0, ${ty}px, 0) scale(${scale})`
          : `translate3d(${tx}vw, ${ty}px, 0) scale(${scale})`;
        statueContainerRef.current.style.opacity = String(opacity);
      }

      if (glowRef.current) {
        const glowScale = 1 + morphProgress * 0.45; // expands outwards
        const glowOpacity = Math.max(0, 0.12 * (1 - morphProgress / 0.7)); // dissolves quickly
        glowRef.current.style.transform = `scale(${glowScale})`;
        glowRef.current.style.opacity = String(glowOpacity);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mounted]);

  /* drive: idle → type → scan → results → stats → loop */
  useEffect(() => {
    if (!mounted) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];

    const q = (fn: () => void, ms: number) => {
      const id = setTimeout(fn, ms);
      timers.current.push(id);
    };

    setTypedN(0); setScanning(false); setShownR(0); setShowStats(false);

    let t = 1300;

    for (let i = 1; i <= QUERY.length; i++) {
      const n = i;
      q(() => setTypedN(n), t);
      t += 52;
    }

    t += 120;
    q(() => setScanning(true), t);
    t += 780;
    q(() => setScanning(false), t);

    for (let r = 1; r <= 3; r++) {
      const rr = r;
      q(() => setShownR(rr), t);
      t += 380;
    }

    q(() => setShowStats(true), t + 100);
    q(() => setCycleKey(k => k + 1), t + 5400);

    return () => timers.current.forEach(clearTimeout);
  }, [mounted, cycleKey]);

  if (!mounted) return (
    <section style={{ minHeight: '100vh', background: 'var(--dark-bg)' }} />
  );

  return (
    <section style={{
      minHeight: '100vh',
      background: 'var(--dark-bg)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      paddingBottom: '80px',
    }}>

      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.016) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        zIndex: 1,
      }} />

      {/* grain texture */}
      <div style={{
        position: 'absolute',
        top: '-50%', left: '-50%',
        width: '200%', height: '200%',
        backgroundImage: GRAIN,
        backgroundSize: '200px 200px',
        opacity: 0.04,
        pointerEvents: 'none',
        zIndex: 3,
        mixBlendMode: 'overlay' as const,
        animation: 'grain-shift 8s steps(10) infinite',
      }} />

      {/* ambient glows — drift wrapper separates translate from scale */}
      <div style={{
        position: 'absolute', width: '800px', height: '800px',
        left: '-160px', top: '-80px', zIndex: 2, pointerEvents: 'none',
        animation: 'orb-drift-1 22s ease-in-out infinite',
      }}>
        <div style={{
          width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(28,47,84,0.5) 0%, transparent 65%)',
          filter: 'blur(60px)',
          animation: 'glow-pulse 6s ease-in-out infinite',
        }} />
      </div>
      <div style={{
        position: 'absolute', width: '700px', height: '700px',
        right: '-80px', top: '10%', zIndex: 2, pointerEvents: 'none',
        animation: 'orb-drift-2 28s ease-in-out infinite',
      }}>
        <div style={{
          width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(200,168,75,0.09) 0%, transparent 65%)',
          filter: 'blur(70px)',
          animation: 'glow-pulse 5s ease-in-out 1.5s infinite',
        }} />
      </div>
      {/* third orb — deep bottom right for extra depth */}
      <div style={{
        position: 'absolute', width: '600px', height: '600px',
        right: '20%', bottom: '-100px', zIndex: 2, pointerEvents: 'none',
        animation: 'orb-drift-1 34s ease-in-out 4s infinite',
      }}>
        <div style={{
          width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(28,47,84,0.28) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'glow-pulse 8s ease-in-out 2s infinite',
        }} />
      </div>

      {/* main 2-col grid */}
      <div style={{
        position: 'relative', zIndex: 10,
        maxWidth: '1240px', margin: '0 auto',
        padding: '0 48px', width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1.1fr',
        gap: '60px',
        alignItems: 'center',
      }}>

        {/* ────── LEFT: Copy ────── */}
        <div ref={copyContainerRef} style={{ willChange: 'transform, opacity' }}>

          {/* H1 — kinetic word reveal */}
          <h1 style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(38px, 4.8vw, 62px)',
            fontWeight: 800,
            color: 'var(--text-light)',
            lineHeight: 1.08,
            letterSpacing: '-0.035em',
            marginBottom: '26px',
          }}>
            {/* Line 1: word-by-word slide up */}
            <span style={{ display: 'block' }}>
              {["Your", "firm's", "intelligence,"].map((word, i) => (
                <span key={word + i} style={{ overflow: 'hidden', display: 'inline-block', marginRight: '0.22em' }}>
                  <motion.span
                    style={{ display: 'inline-block' }}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.12 + i * 0.09 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            {/* Line 2: full phrase with shimmer, single reveal */}
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                className="gold-shimmer"
                style={{ display: 'inline-block' }}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.34 }}
              >
                finally in one place.
              </motion.span>
            </span>
          </h1>

          {/* subtext */}
          <p style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '16px',
            color: 'var(--text-muted)',
            lineHeight: 1.75,
            maxWidth: '520px',
            marginBottom: '42px',
            animation: 'fade-up 0.7s ease-out both',
            animationDelay: '240ms',
          }}>
            Vyas turns the scattered mess of legal work: PDFs on five laptops, instructions buried in
            WhatsApp, the context that lives only in a senior&apos;s head, into a single, searchable,
            intelligent system.
            <br /><br />
            Upload a matter and get an instant synopsis, a built chronology, and clause-level risk
            analysis. The knowledge stays with the firm, even when the people don&apos;t.
          </p>

          {/* CTAs */}
          <div style={{
            display: 'flex', gap: '16px', alignItems: 'center',
            flexWrap: 'wrap', marginBottom: '48px',
            animation: 'fade-up 0.7s ease-out both',
            animationDelay: '360ms',
          }}>
            <LiquidButton variant="default">Request early access</LiquidButton>
            <LiquidButton variant="secondary">See how it works</LiquidButton>
          </div>
        </div>

        {/* ────── RIGHT: Lady Justice Statue ────── */}
        <div
          ref={statueContainerRef}
          style={{
            animation: 'fade-up 0.8s ease-out 200ms both',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            willChange: 'transform, opacity',
          }}
        >
          {/* Subtle Ambient Gold Glow behind the statue */}
          <div
            ref={glowRef}
            style={{
              position: 'absolute',
              width: '450px',
              height: '450px',
              background: 'radial-gradient(circle, rgba(200, 168, 75, 0.12) 0%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
              zIndex: 1,
              willChange: 'transform, opacity',
            }}
          />

          {/* Floating card wrapper */}
          <div style={{
            animation: 'float-card 6s ease-in-out infinite',
            zIndex: 2,
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/lady_justice_highres.png"
              alt="Vyas Lady Justice"
              style={{
                width: '100%',
                maxWidth: '480px',
                height: 'auto',
                maxHeight: '560px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7)) contrast(1.08) brightness(1.02)',
                // Linear-gradient mask to fade the flat cut-off bottom edge
                maskImage: 'linear-gradient(to bottom, black 72%, transparent 95%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 95%)',
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
