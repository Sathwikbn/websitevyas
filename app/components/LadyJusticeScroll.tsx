'use client';
import { useState, useEffect, useRef } from 'react';

interface TextOverlay {
  start: number;
  end: number;
  peakStart: number;
  peakEnd: number;
  title: string;
  subtitle: string;
  align: 'left' | 'right';
}

const OVERLAYS: TextOverlay[] = [
  {
    start: 0.05, peakStart: 0.12, peakEnd: 0.22, end: 0.28,
    title: 'LAW IS DYNAMIC',
    subtitle: 'Yet static files lock your intelligence in PDF silos. We changed that.',
    align: 'left',
  },
  {
    start: 0.30, peakStart: 0.38, peakEnd: 0.48, end: 0.54,
    title: 'PRECISION AT SCALE',
    subtitle: 'A flawless, clause-level representation of every legal obligation, tokenized and versioned.',
    align: 'right',
  },
  {
    start: 0.56, peakStart: 0.64, peakEnd: 0.74, end: 0.80,
    title: 'COMPLIANCE WITHOUT DRIFT',
    subtitle: 'Unlike generic models, Vyas operates on your historical truth. Zero hallucinations.',
    align: 'left',
  },
  {
    start: 0.82, peakStart: 0.88, peakEnd: 0.94, end: 0.98,
    title: 'THE LDX PROTOCOL',
    subtitle: 'Contracts compiled into code. Multiply the 14-Hour Lawyer.',
    align: 'right',
  },
];

const TOTAL_FRAMES = 225;
const EAGER_COUNT = 5;    // frames to load before unlocking animation
const LAZY_BATCH = 40;    // frames per lazy-load batch

export default function LadyJusticeScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  // Images live in a ref so loading callbacks never trigger re-renders
  const imagesRef = useRef<(HTMLImageElement | undefined)[]>(
    new Array(TOTAL_FRAMES).fill(undefined)
  );

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  const stateRef = useRef({
    currentFrame: 1,
    targetFrame: 1,
    scrollProgress: 0,
    width: 0,
    height: 0,
    frameStep: 1,
    effectiveFrames: TOTAL_FRAMES,
  });

  // ── Load frames: eager first, then lazy batches ──────────────────────────
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const frameStep = isMobile ? 2 : 1;
    const frameNums: number[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i += frameStep) frameNums.push(i);
    const effectiveFrames = frameNums.length;

    stateRef.current.frameStep = frameStep;
    stateRef.current.effectiveFrames = effectiveFrames;

    let totalLoaded = 0;
    let eagerLoaded = 0;
    let animStarted = false;
    const eagerSet = new Set(frameNums.slice(0, EAGER_COUNT));

    const loadOne = (frameNum: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        const padded = String(frameNum).padStart(3, '0');

        let fired = false;
        const done = () => {
          if (fired) return;
          fired = true;
          imagesRef.current[frameNum - 1] = img;
          totalLoaded++;
          if (eagerSet.has(frameNum)) eagerLoaded++;

          setLoadProgress(Math.round((totalLoaded / effectiveFrames) * 100));

          if (!animStarted && eagerLoaded >= EAGER_COUNT) {
            animStarted = true;
            setLoading(false);
          }
          resolve();
        };

        // Set handlers before src so cached images don't race
        img.onload = done;
        img.onerror = done;
        img.src = `/images2/ezgif-62d39e07dbd17ace-jpg/ezgif-frame-${padded}.jpg`;
        // If browser already has it cached and complete, fire manually
        if (img.complete) done();
      });

    // Eager frames start immediately
    frameNums.slice(0, EAGER_COUNT).forEach((n) => loadOne(n));

    // Lazy frames load in batches after yielding to the browser
    const loadLazy = async () => {
      const lazy = frameNums.slice(EAGER_COUNT);
      for (let i = 0; i < lazy.length; i += LAZY_BATCH) {
        await Promise.all(lazy.slice(i, i + LAZY_BATCH).map(loadOne));
      }
    };
    setTimeout(loadLazy, 50);

    // Safety unlock after 2 s if images are slow or never fire
    const fallback = setTimeout(() => {
      if (!animStarted) { animStarted = true; setLoading(false); }
    }, 2000);

    return () => clearTimeout(fallback);
  }, []);

  // ── Canvas + rAF render loop ──────────────────────────────────────────────
  useEffect(() => {
    if (loading) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const { frameStep, effectiveFrames } = stateRef.current;

    const drawFrame = (effectiveIdx: number) => {
      const frameNum = Math.min(
        Math.max(Math.round((effectiveIdx - 1) * frameStep) + 1, 1),
        TOTAL_FRAMES
      );
      const img = imagesRef.current[frameNum - 1];
      if (!img || !img.complete || !img.naturalWidth) return;

      const cw = stateRef.current.width;
      const ch = stateRef.current.height;
      if (!cw || !ch) return;

      ctx.clearRect(0, 0, cw, ch);

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const cvRatio = cw / ch;
      let dw: number, dh: number, dx: number, dy: number;

      if (cvRatio > imgRatio) {
        dw = cw;
        dh = cw / imgRatio;
        dx = 0;
        dy = (ch - dh) / 2;
      } else {
        dw = ch * imgRatio;
        dh = ch;
        dx = (cw - dw) / 2;
        dy = 0;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      stateRef.current.width = canvas.width;
      stateRef.current.height = canvas.height;
      drawFrame(Math.round(stateRef.current.currentFrame));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    let animId: number;

    const loop = () => {
      const state = stateRef.current;
      const diff = state.targetFrame - state.currentFrame;

      if (Math.abs(diff) > 0.05) {
        state.currentFrame += diff * 0.08;
        drawFrame(Math.round(state.currentFrame));
      }

      const p = state.scrollProgress;

      // ── Text overlays ──
      OVERLAYS.forEach((overlay, idx) => {
        const el = textRefs.current[idx];
        if (!el) return;

        let opacity = 0, scale = 0.95, ty = 15;

        if (p >= overlay.start && p <= overlay.end) {
          if (p < overlay.peakStart) {
            const t = (p - overlay.start) / (overlay.peakStart - overlay.start);
            opacity = t; scale = 0.95 + t * 0.05; ty = 15 - t * 15;
          } else if (p > overlay.peakEnd) {
            const t = (p - overlay.peakEnd) / (overlay.end - overlay.peakEnd);
            opacity = 1 - t; scale = 1 + t * 0.03; ty = -(t * 15);
          } else {
            opacity = 1; scale = 1; ty = 0;
          }
        }

        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${ty}px) scale(${scale})`;
        el.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
      });

      // ── Scroll indicator fades out once scrolling begins ──
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = String(
          Math.max(0, 0.6 - p * 12)
        );
      }

      // ── Right-edge progress line ──
      if (progressLineRef.current) {
        progressLineRef.current.style.height = `${p * 100}%`;
      }

      // ── Spotlight drifts as frames advance ──
      if (spotlightRef.current) {
        const sx = 50 + (p - 0.5) * 30;   // 35 % → 65 % left
        const sy = 60 - p * 25;            // 60 % → 35 % top
        spotlightRef.current.style.background =
          `radial-gradient(circle at ${sx}% ${sy}%, transparent 22%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0.88) 100%)`;
      }
      // ── Canvas Fade-in based on scroll depth (using matching cubic ease-in-out curve) ──
      const sy = window.scrollY;
      const rawFadeProgress = Math.min(Math.max(sy / 500, 0), 1);
      const fadeProgress = rawFadeProgress < 0.5
        ? 4 * rawFadeProgress * rawFadeProgress * rawFadeProgress
        : 1 - Math.pow(-2 * rawFadeProgress + 2, 3) / 2;

      if (canvasRef.current) {
        canvasRef.current.style.opacity = String(fadeProgress);
        const canvasScale = 0.96 + fadeProgress * 0.04; // smooth camera zoom from 0.96 to 1
        canvasRef.current.style.transform = `scale(${canvasScale}) translate3d(0,0,0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      stateRef.current.scrollProgress = p;
      stateRef.current.targetFrame = p * (effectiveFrames - 1) + 1;
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        height: '400vh',
        backgroundColor: '#000000',
        zIndex: 5,
        marginTop: '-100vh',
        pointerEvents: 'none',
      }}
    >
      {/* ── Preloader ── */}
      {loading && (
        <div
          style={{
            position: 'fixed', inset: 0, backgroundColor: '#000000', zIndex: 9999,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            style={{
              position: 'absolute', width: '400px', height: '400px',
              background: 'radial-gradient(circle, rgba(200,168,75,0.08) 0%, transparent 70%)',
              filter: 'blur(50px)', pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', textAlign: 'center', maxWidth: '380px', width: '100%' }}>
            <h3
              style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 700,
                color: 'var(--gold)', letterSpacing: '0.15em', marginBottom: '20px',
                textTransform: 'uppercase',
              }}
            >
              Initializing Lady Justice Protocol
            </h3>
            <div
              style={{
                height: '2px', width: '100%', backgroundColor: 'rgba(255,255,255,0.08)',
                borderRadius: '10px', overflow: 'hidden', marginBottom: '12px',
              }}
            >
              <div
                style={{
                  height: '100%', width: `${loadProgress}%`,
                  backgroundColor: 'var(--gold)', boxShadow: '0 0 8px var(--gold)',
                  transition: 'width 0.1s ease-out',
                }}
              />
            </div>
            <div
              style={{
                fontFamily: '"JetBrains Mono", monospace', fontSize: '10px',
                color: 'var(--text-muted)', letterSpacing: '0.05em',
              }}
            >
              Compiling assets... {loadProgress}%
            </div>
          </div>
        </div>
      )}

      {/* ── Sticky viewport ── */}
      <div
        style={{
          position: 'sticky', top: 0, height: '100vh', width: '100%',
          overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            willChange: 'transform, opacity',
            opacity: 0,
          }}
        />

        {/* Spotlight — shifts position as scroll advances */}
        <div
          ref={spotlightRef}
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(circle at 50% 60%, transparent 22%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0.88) 100%)',
          }}
        />

        {/* Ambient gold glow */}
        <div
          style={{
            position: 'absolute', width: '600px', height: '600px',
            bottom: '-10%', left: '-10%',
            background: 'radial-gradient(circle, rgba(200,168,75,0.03) 0%, transparent 70%)',
            filter: 'blur(80px)', pointerEvents: 'none',
          }}
        />

        {/* Right-edge scroll progress line */}
        <div
          style={{
            position: 'absolute', right: 0, top: 0, width: '2px', height: '100%',
            backgroundColor: 'rgba(255,255,255,0.06)', zIndex: 20, pointerEvents: 'none',
          }}
        >
          <div
            ref={progressLineRef}
            style={{
              width: '100%', height: '0%',
              backgroundColor: 'var(--gold)', boxShadow: '0 0 6px var(--gold)',
            }}
          />
        </div>

        {/* Text overlays — alternate left / right */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
          {OVERLAYS.map((overlay, index) => {
            const isLeft = overlay.align === 'left';
            return (
              <div
                key={index}
                ref={(el) => { textRefs.current[index] = el; }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  ...(isLeft
                    ? { left: 'clamp(24px, 8vw, 120px)', right: 'auto' }
                    : { right: 'clamp(24px, 8vw, 120px)', left: 'auto' }),
                  maxWidth: '420px',
                  opacity: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isLeft ? 'flex-start' : 'flex-end',
                  textAlign: isLeft ? 'left' : 'right',
                }}
              >
                {/* Chapter counter */}
                <div
                  style={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '10px',
                    color: 'rgba(200,168,75,0.5)',
                    letterSpacing: '0.12em',
                    marginBottom: '10px',
                  }}
                >
                  {String(index + 1).padStart(2, '0')} / {String(OVERLAYS.length).padStart(2, '0')}
                </div>

                {/* Eyebrow badge */}
                <div
                  style={{
                    fontFamily: 'Manrope, sans-serif', fontSize: '10px', fontWeight: 800,
                    color: 'var(--gold)', letterSpacing: '0.2em', textTransform: 'uppercase',
                    marginBottom: '16px',
                    background: 'rgba(200,168,75,0.08)',
                    border: '1px solid rgba(200,168,75,0.2)',
                    padding: '4px 10px', borderRadius: '4px',
                  }}
                >
                  VYAS PROTOCOL
                </div>

                {/* Heading */}
                <h2
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: 'clamp(22px, 3vw, 46px)',
                    fontWeight: 800, color: 'var(--text-light)',
                    lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '16px',
                    textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                  }}
                >
                  {overlay.title}
                </h2>

                {/* Subtitle */}
                <p
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: 'clamp(13px, 1.4vw, 16px)',
                    color: 'var(--text-muted)', lineHeight: 1.65, maxWidth: '360px',
                    textShadow: '0 2px 10px rgba(0,0,0,0.8)',
                  }}
                >
                  {overlay.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scroll indicator — fades out once scrolling starts */}
        <div
          ref={scrollIndicatorRef}
          style={{
            position: 'absolute', bottom: '40px', left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
            opacity: 0.6, zIndex: 11, pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: '9px',
              color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase',
            }}
          >
            Scroll to Navigate
          </span>
          <div
            style={{
              width: '1px', height: '30px',
              background: 'linear-gradient(to bottom, var(--gold), transparent)',
              position: 'relative', overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                background: '#ffffff', animation: 'scan-vert 2.5s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
