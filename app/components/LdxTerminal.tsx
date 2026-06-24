'use client';
import { useState, useEffect, useRef } from 'react';

const QUERIES = [
  {
    q: 'query("Change of Control")',
    results: [
      { clause: '§12.4', title: 'Change of Control', risk: 'HIGH', rC: '#C0392B', rBg: 'rgba(192,57,43,0.1)' },
      { clause: '§19.2', title: 'Drag-Along Rights', risk: 'MED', rC: '#C8841A', rBg: 'rgba(200,132,26,0.1)' },
      { clause: '§24.1', title: 'Assignment Clause', risk: 'LOW', rC: '#2D7D52', rBg: 'rgba(45,125,82,0.1)' },
    ],
  },
  {
    q: 'query("Indemnity Clause")',
    results: [
      { clause: '§8.1', title: 'Liability Cap', risk: 'HIGH', rC: '#C0392B', rBg: 'rgba(192,57,43,0.1)' },
      { clause: '§11.3', title: 'Consequential Loss', risk: 'HIGH', rC: '#C0392B', rBg: 'rgba(192,57,43,0.1)' },
      { clause: '§15.7', title: 'Force Majeure', risk: 'CLEAR', rC: '#2D7D52', rBg: 'rgba(45,125,82,0.1)' },
    ],
  },
];

export default function LdxTerminal() {
  const [mounted, setMounted] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [typedN, setTypedN] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [shownR, setShownR] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const [statCount, setStatCount] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];

    const curr = QUERIES[qIdx];
    const q = (fn: () => void, ms: number) => {
      timers.current.push(setTimeout(fn, ms));
    };

    setTypedN(0); setScanning(false); setShownR(0); setShowStats(false); setStatCount(0);

    let t = 800;

    for (let i = 1; i <= curr.q.length; i++) {
      const n = i;
      q(() => setTypedN(n), t);
      t += 48;
    }

    t += 120;
    q(() => setScanning(true), t);
    t += 700;
    q(() => setScanning(false), t);

    for (let r = 1; r <= 3; r++) {
      const rr = r;
      q(() => setShownR(rr), t);
      t += 360;
    }

    q(() => setShowStats(true), t + 100);

    /* count 147 up when stats appear */
    q(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 900, 1);
        setStatCount(Math.round((1 - Math.pow(1 - p, 3)) * 147));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, t + 150);

    /* cycle to next query */
    q(() => {
      setQIdx(i => (i + 1) % QUERIES.length);
      setCycleKey(k => k + 1);
    }, t + 5000);

    return () => timers.current.forEach(clearTimeout);
  }, [mounted, cycleKey, qIdx]);

  if (!mounted) return null;

  const curr = QUERIES[qIdx];

  return (
    <div style={{
      background: 'var(--dark-bg)',
      border: '1px solid var(--border)',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 32px 80px rgba(8,14,26,0.35), 0 8px 24px rgba(8,14,26,0.2)',
    }}>
      {/* window chrome */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '7px',
        padding: '13px 18px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface-2)',
      }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#C0392B', opacity: 0.9 }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#C8841A', opacity: 0.9 }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2D7D52', opacity: 0.9 }} />
        <span style={{ marginLeft: '10px', fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#6A7E9E' }}>
          Arcadia_SHA_v3.ldx
        </span>
        <span style={{
          marginLeft: 'auto', fontFamily: 'Manrope, sans-serif', fontSize: '9px', fontWeight: 700,
          background: 'rgba(200,168,75,0.15)', color: 'var(--gold)',
          padding: '2px 7px', borderRadius: '4px', letterSpacing: '0.06em',
        }}>LDX v2.1</span>
      </div>

      {/* meta + query bar */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px', color: '#6A7E9E', marginBottom: '10px',
        }}>
          <span style={{ color: 'var(--gold)' }}>matter</span>
          {': '}<span style={{ color: '#EEF2F8' }}>&quot;Arcadia_SHA_v3&quot;</span>
          {', '}
          <span style={{ color: 'var(--gold)' }}>clauses</span>
          {': '}<span style={{ color: '#EEF2F8' }}>147</span>
        </div>

        {/* animated query bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: scanning ? 'rgba(200,168,75,0.1)' : 'rgba(200,168,75,0.07)',
          border: scanning ? '1px solid rgba(200,168,75,0.42)' : '1px solid rgba(200,168,75,0.25)',
          borderRadius: '7px', padding: '9px 13px',
          transition: 'all 0.3s ease',
        }}>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: 'var(--gold)' }}>$</span>
          <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: '#EEF2F8', flex: 1 }}>
            {curr.q.slice(0, typedN)}
            {typedN < curr.q.length && (
              <span style={{
                display: 'inline-block', width: '7px', height: '14px',
                background: 'var(--gold)', marginLeft: '1px',
                verticalAlign: 'text-bottom',
                animation: 'blink 0.75s step-end infinite',
              }} />
            )}
          </span>
          {scanning && (
            <span style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', color: 'var(--gold)',
              animation: 'pulse-gold 0.6s ease-in-out infinite',
            }}>⠿</span>
          )}
        </div>

        {/* scan progress bar */}
        {scanning && (
          <div style={{
            height: '2px', background: 'rgba(200,168,75,0.12)',
            borderRadius: '2px', overflow: 'hidden', marginTop: '8px',
          }}>
            <div style={{
              height: '100%', background: 'var(--gold)',
              borderRadius: '2px', animation: 'fill-bar 0.7s ease-out forwards',
            }} />
          </div>
        )}
      </div>

      {/* results */}
      <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '140px' }}>
        {shownR > 0 && (
          <div style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '9px', color: '#6A7E9E', letterSpacing: '0.1em', marginBottom: '4px',
            animation: 'fade-up 0.3s ease-out both',
          }}>
            {shownR < 3 ? `${shownR} / 3 RESULTS…` : '3 RESULTS · 0.4s'}
          </div>
        )}
        {curr.results.slice(0, shownR).map((r, i) => (
          <div key={`${qIdx}-${r.clause}`} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '8px', padding: '10px 13px',
            animation: 'result-in 0.35s cubic-bezier(0.25,0.46,0.45,0.94) both',
            animationDelay: `${i * 55}ms`,
          }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: 'var(--gold)', minWidth: '34px', flexShrink: 0 }}>{r.clause}</span>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: '#A8B8D0', flex: 1 }}>{r.title}</span>
            <span style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: '8px', fontWeight: 700,
              color: r.rC, background: r.rBg, border: `1px solid ${r.rC}44`,
              borderRadius: '3px', padding: '2px 6px', letterSpacing: '0.08em', flexShrink: 0,
            }}>{r.risk}</span>
          </div>
        ))}
      </div>

      {/* stats bar — count-up on 147 */}
      <div style={{
        borderTop: '1px solid var(--border)', padding: '10px 18px',
        display: 'flex', gap: '20px', background: 'var(--surface-2)',
        transition: 'opacity 0.4s ease',
        opacity: showStats ? 1 : 0,
      }}>
        {[
          { val: showStats ? statCount.toString() : '0', label: 'clauses indexed' },
          { val: '0.4s', label: 'query time' },
          { val: '0', label: 'hallucinations' },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', fontWeight: 700, color: 'var(--gold)' }}>{s.val}</span>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '10px', color: '#6A7E9E' }}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
