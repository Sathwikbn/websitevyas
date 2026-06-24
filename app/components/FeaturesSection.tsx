'use client';

import ScrollReveal from './ScrollReveal';

const features = [
  {
    num: '01',
    label: 'Structured Storage',
    title: 'The Living Archive',
    subtitle: 'Stop uploading. Start building.',
    bullets: [
      'Replace the shopping bag of messy PDFs with an addressable, versioned archive in the LDX format',
      'Every draft tracked by version — the "final" is never in doubt again'
    ],
    icon: '🏛',
  },
  {
    num: '02',
    label: 'Case Synopsis',
    title: 'The Crux',
    subtitle: 'The full picture in seconds, not days.',
    bullets: [
      'Vyas reads the matter and surfaces the facts, obligations, and key details that matter',
      'Senior partner or first-day intern, everyone starts from the same context'
    ],
    icon: '⚡',
  },
  {
    num: '03',
    label: 'Intelligent Case Diary',
    title: 'Built for the moment it matters.',
    subtitle: 'Every deadline, mapped to its source.',
    bullets: [
      'Deadlines, filing dates, and follow-ups linked directly to the case files they belong to',
      'No more juggling spreadsheets and WhatsApp threads. Nothing slips through the cracks'
    ],
    icon: '📅',
  },
  {
    num: '04',
    label: 'Automated List of Events',
    title: 'Chronology',
    subtitle: 'Reconstruct the full chronology, instantly.',
    bullets: [
      'Turn thousands of pages into a clear, chronological story automatically',
      'Spot gaps in seconds and walk in prepared: a hearing, a closing, or a board call'
    ],
    icon: '↺',
  },
  {
    num: '05',
    label: 'Risk Analysis',
    title: 'Proofreading & Risk Analysis',
    subtitle: 'Find the liability before it finds you.',
    bullets: [
      'Scan entire document stacks for risky clauses and indemnity traps, each flagged with a citation',
      'Every flag comes with a human-in-the-loop review step, so judgment stays with the lawyer'
    ],
    icon: '⚠',
  },
  {
    num: '06',
    label: 'AI Associates',
    title: 'Knowledge that stays. Expertise that pays.',
    subtitle: 'Assistants that understand legal logic, not just patterns.',
    bullets: [
      'Trained assistants loaded with your matter\'s full context, so they answer with the case in mind',
      'Grounded in your documents and built to not hallucinate, not a generic chatbot'
    ],
    icon: '✦',
  },
  {
    num: '07',
    label: 'Team Workspaces',
    title: "The Firm's Brain",
    subtitle: 'Synced and secure.',
    bullets: [
      'Access-controlled workspaces where files, communications, and strategy stay together',
      'When someone leaves, the next person picks up the full history, not a blank page'
    ],
    icon: '👥',
  },
  {
    num: '08',
    label: 'Vyas Marketplace',
    title: 'Monetize Expertise',
    subtitle: "Don't just use your expertise, monetize it.",
    bullets: [
      'Train specialized Associate bots on your own legal patterns',
      'Share or sell them to the community — a closed ecosystem where the best work gets rewarded'
    ],
    icon: '🛒',
  },
];

export default function FeaturesSection() {
  return (
    <section id="product" style={{ background: 'var(--dark-bg)', padding: '120px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--gold)' }}>HOW IT WORKS</div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: 'clamp(32px, 4vw, 50px)',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              marginTop: '12px',
            }}>
              Find anything. Know everything.
            </h2>
          </ScrollReveal>
        </div>

        {/* 2-column layout for detailed bullets */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))',
          gap: '32px',
        }}>
          {features.map((f, i) => (
            <ScrollReveal key={i} delay={100 * (i % 2)}>
              <div
                className="card-gold-line"
                style={{
                  position: 'relative',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '40px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                }}
                onMouseMove={e => {
                  const el = e.currentTarget as HTMLElement;
                  const rect = el.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  el.style.background = `radial-gradient(380px circle at ${x}px ${y}px, rgba(200,168,75,0.09) 0%, var(--surface) 68%)`;
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(-4px)';
                  el.style.borderColor = 'rgba(200,168,75,0.5)';
                  el.style.boxShadow = '0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(200,168,75,0.25)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = 'translateY(0)';
                  el.style.borderColor = 'var(--border)';
                  el.style.boxShadow = 'none';
                  el.style.background = 'var(--surface)';
                }}
              >
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.1em' }}>
                    {f.num}
                  </span>
                  <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.15)' }}>·</span>
                  <span style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#A8B8D0',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                  }}>
                    {f.label}
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: '24px' }}>{f.icon}</span>
                </div>

                {/* Subtitle & Title */}
                <h3 style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  marginBottom: '6px',
                }}>
                  {f.title}
                </h3>
                <div style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--gold)',
                  marginBottom: '20px',
                  letterSpacing: '0.02em',
                }}>
                  {f.subtitle}
                </div>

                {/* Bullets */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  marginTop: 'auto',
                }}>
                  {f.bullets.map((b, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <span style={{ color: 'var(--gold)', fontSize: '14px', flexShrink: 0, marginTop: '2px' }}>●</span>
                      <p style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '14px',
                        color: '#A8B8D0',
                        lineHeight: 1.6,
                        margin: 0,
                      }}>
                        {b}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
