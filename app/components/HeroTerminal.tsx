'use client';
import { useEffect, useRef, useState } from 'react';

const TERMINAL_LINES = [
  'MATTER: Arcadia_SHA_v3',
  'LDX v2.1 · 147 clauses indexed',
  '──────────────────────────────',
  '⚠ CLAUSE 12.4 — Change of Control',
  '  Type: Trigger · Risk: HIGH',
  '  "Consent required from 60%..."',
  '',
  '✓ CLAUSE 8.1 — Governing Law',
  '  Type: Standard · Risk: LOW',
  '  "Jurisdiction: Mumbai NCLT"',
  '',
  '◈ TIMELINE EVENT — 14 Mar 2024',
  '  "Board resolution passed..."',
  '──────────────────────────────',
  'AI ASSOCIATE READY',
];

type Phase = 'uploading' | 'typing' | 'done';

export default function HeroTerminal() {
  const [phase, setPhase] = useState<Phase>('uploading');
  const [progress, setProgress] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  const phaseRef = useRef<Phase>('uploading');
  const progressRef = useRef(0);
  const lineIdxRef = useRef(0);
  const charIdxRef = useRef(0);
  const displayedRef = useRef<string[]>([]);

  const reset = () => {
    phaseRef.current = 'uploading';
    progressRef.current = 0;
    lineIdxRef.current = 0;
    charIdxRef.current = 0;
    displayedRef.current = [];
    setPhase('uploading');
    setProgress(0);
    setDisplayedLines([]);
    setCurrentLine('');
    setLineIdx(0);
    setCharIdx(0);
  };

  useEffect(() => {
    let raf: ReturnType<typeof setTimeout>;

    const tick = () => {
      const p = phaseRef.current;

      if (p === 'uploading') {
        if (progressRef.current < 100) {
          progressRef.current += 2.5;
          setProgress(Math.min(progressRef.current, 100));
          raf = setTimeout(tick, 30);
        } else {
          phaseRef.current = 'typing';
          setPhase('typing');
          raf = setTimeout(tick, 400);
        }
      } else if (p === 'typing') {
        const li = lineIdxRef.current;
        if (li >= TERMINAL_LINES.length) {
          phaseRef.current = 'done';
          setPhase('done');
          raf = setTimeout(() => { reset(); }, 3000);
          return;
        }
        const line = TERMINAL_LINES[li];
        const ci = charIdxRef.current;
        if (ci <= line.length) {
          const partial = line.slice(0, ci);
          setCurrentLine(partial);
          charIdxRef.current++;
          raf = setTimeout(tick, ci === 0 ? 120 : 18);
        } else {
          displayedRef.current = [...displayedRef.current, line];
          setDisplayedLines([...displayedRef.current]);
          setCurrentLine('');
          lineIdxRef.current++;
          charIdxRef.current = 0;
          raf = setTimeout(tick, line === '' ? 60 : 80);
        }
      }
    };

    raf = setTimeout(tick, 600);
    return () => clearTimeout(raf);
  }, []);

  return (
    <div
      style={{
        background: '#0F1828',
        border: '1px solid #1E2D48',
        borderTop: '1px solid #C8A84B',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(200,168,75,0.08)',
        width: '100%',
        maxWidth: '480px',
      }}
    >
      {/* Terminal title bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px', borderBottom: '1px solid #1E2D48' }}>
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#3A2020' }} />
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#2A2A1A' }} />
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#1A2A1A' }} />
        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#6A7E9E', marginLeft: '8px' }}>
          vyas-ldx-parser · active
        </span>
        <span style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#C8A84B', boxShadow: '0 0 6px #C8A84B' }} />
      </div>

      {/* Content */}
      <div style={{ padding: '20px', minHeight: '320px', fontFamily: '"JetBrains Mono", monospace' }}>
        {phase === 'uploading' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '44px', background: '#1E2D48', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>
                📄
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#EEF2F8', marginBottom: '4px' }}>Arcadia_SHA_v3_FINAL.pdf</div>
                <div style={{ fontSize: '10px', color: '#6A7E9E' }}>2.4 MB · PDF Document</div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', color: '#A8B8D0' }}>Parsing document...</span>
                <span style={{ fontSize: '11px', color: '#C8A84B' }}>{Math.round(progress)}%</span>
              </div>
              <div style={{ height: '4px', background: '#1E2D48', borderRadius: '2px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #C8A84B, #D4AE52)',
                    borderRadius: '2px',
                    transition: 'width 0.05s linear',
                    boxShadow: '0 0 8px rgba(200,168,75,0.5)',
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
              {['Extracting clauses', 'Building timeline', 'Tagging risk flags'].map((s, i) => (
                <span key={s} style={{ fontSize: '10px', color: progress > i * 33 ? '#C8A84B' : '#3A4A62', fontFamily: '"JetBrains Mono", monospace', transition: 'color 0.3s' }}>
                  {progress > i * 33 ? '✓' : '○'} {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {(phase === 'typing' || phase === 'done') && (
          <div>
            {displayedLines.map((line, i) => (
              <div key={i} style={{ fontSize: '12px', lineHeight: '1.8', color: getLineColor(line), whiteSpace: 'pre' }}>
                {line || '\u00A0'}
              </div>
            ))}
            {phase === 'typing' && (
              <div style={{ fontSize: '12px', lineHeight: '1.8', color: getLineColor(currentLine), whiteSpace: 'pre' }}>
                {currentLine}<span className="blink" style={{ color: '#C8A84B' }}>▊</span>
              </div>
            )}
            {phase === 'done' && (
              <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(45,125,82,0.1)', border: '1px solid rgba(45,125,82,0.3)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>✓</span>
                <div>
                  <div style={{ fontSize: '12px', color: '#3DA066', fontWeight: 600 }}>Case Synopsis Ready</div>
                  <div style={{ fontSize: '10px', color: '#6A7E9E', marginTop: '2px' }}>147 clauses · 3 risk flags · Timeline complete</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function getLineColor(line: string): string {
  if (line.startsWith('⚠') || line.includes('Risk: HIGH')) return '#D94F40';
  if (line.startsWith('✓') || line.includes('Risk: LOW')) return '#3DA066';
  if (line.startsWith('◈')) return '#C8A84B';
  if (line.startsWith('──')) return '#1E2D48';
  if (line.startsWith('MATTER') || line.startsWith('LDX')) return '#EEF2F8';
  if (line.startsWith('AI ASSOCIATE')) return '#C8A84B';
  if (line.startsWith('  ')) return '#A8B8D0';
  return '#EEF2F8';
}
