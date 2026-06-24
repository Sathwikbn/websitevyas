'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ScrollReveal from '../components/ScrollReveal';

const Navbar = dynamic(() => import('../components/Navbar'), { ssr: false });
const Footer = dynamic(() => import('../components/Footer'), { ssr: false });

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: '/ month',
    subtitle: 'For solo practitioners, early pilots, and small teams getting started.',
    features: [
      '4,000 credits every month',
      'Full access to core features: storage, synopsis, chronology, risk analysis, AI Associates',
      'Organization-level credits — add as many users and workspaces as you like',
      'Designed so a genuine one- or two-lawyer practice can work on it, every day'
    ],
    cta: 'Start free',
    ctaStyle: 'outline-navy',
    highlight: false,
    badge: null,
    borderStyle: '1px solid #E0D4B8',
    bg: 'var(--cream-surface)',
  },
  {
    name: 'Pro',
    price: 'Contact',
    period: 'for pricing',
    subtitle: 'For active firms and in-house teams using Vyas as part of daily work.',
    features: [
      '14,000 credits every month',
      'Everything in Free, with room for serious, regular use — research, repeated document processing, timelines, risk review across matters',
      'Organization-level credits shared across your whole team',
      'Top-up credit packs available when you need them, carried forward until used'
    ],
    cta: 'Upgrade to Pro',
    ctaStyle: 'gold-filled',
    highlight: true,
    badge: 'Most Popular',
    borderStyle: '1px solid var(--gold)',
    bg: 'var(--navy)',
  },
  {
    name: 'Charter Program',
    price: 'Invite-only',
    period: '· 6 months',
    subtitle: 'For founding firms helping shape what Vyas becomes.',
    features: [
      '15,000 credits every month for six months',
      'Direct line to the team building the product',
      'Your feedback directly shapes the roadmap',
      'A front-row seat — and a say — in the early product'
    ],
    cta: 'Apply to the Charter Program',
    ctaStyle: 'outline-gold',
    highlight: false,
    badge: 'Limited Spots',
    borderStyle: '2px dashed var(--gold)',
    bg: 'var(--cream-surface)',
  },
];

const faqs = [
  {
    q: 'Do I pay per user?',
    a: 'No. Credits belong to your organization, not to individuals. Add your whole team — and even invite clients to view a matter — without changing what you pay.'
  },
  {
    q: 'What happens when I run out of credits?',
    a: 'Running low? Top up anytime, or your allowance refreshes next cycle.'
  },
  {
    q: 'Can I use Vyas for free?',
    a: 'Yes. The Free plan includes 4,000 credits every month and full access to core features. A genuine small practice can run on it indefinitely.'
  },
  {
    q: 'Do top-up credits expire?',
    a: 'No. Credit packs carry forward until you use them.'
  },
  {
    q: 'How is this different from paying per seat?',
    a: 'Per-seat pricing punishes you for growing your team. Vyas doesn\'t. You pay for the work the system does — so the cost tracks your actual usage, not your headcount.'
  }
];

const creditUsage = [
  { action: 'Uploading & indexing documents', cost: 'lowest cost (deliberately — we never want price to stop you building your archive)' },
  { action: 'Building a chronology / list of events', cost: 'low cost' },
  { action: 'Risk analysis', cost: 'moderate cost' },
  { action: 'Planning AI assists', cost: 'moderate cost' },
  { action: 'AI Associate (research chat)', cost: 'highest cost (it\'s the heaviest AI work)' }
];

export default function Pricing() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '50vh',
        background: 'var(--dark-bg)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '80px',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.7,
          zIndex: 1,
        }} />
        <div style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          left: '50%',
          top: '10%',
          background: 'radial-gradient(circle, rgba(200, 168, 75, 0.05) 0%, transparent 75%)',
          filter: 'blur(80px)',
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: '900px', margin: '0 auto', padding: '0 40px', textAlign: 'center' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--gold)', marginBottom: '24px' }}>PRICING PLANS</div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 700,
              color: 'var(--text-light)',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              marginBottom: '24px',
            }}>
              Simple, usage-based pricing. Built for firms of every size.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: '18px',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              maxWidth: '720px',
              margin: '0 auto',
            }}>
              Vyas is priced on what you actually use, not on how many seats you fill. Add your whole team, invite your clients to view a matter, spin up as many workspaces as you need. You pay for the work the system does, not for the number of people watching it happen.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── HOW IT WORKS & CREDIT PACKS ── */}
      <section style={{
        background: 'var(--cream-bg)',
        padding: '120px 80px 100px',
        clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
        marginTop: '-60px',
        paddingTop: '140px',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '64px', alignItems: 'center', marginBottom: '80px' }}>
            <div>
              <ScrollReveal>
                <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>THE CREDIT MODEL</div>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h2 style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(28px, 3.5vw, 40px)',
                  fontWeight: 700,
                  color: 'var(--text-dark)',
                  lineHeight: 1.2,
                  marginBottom: '24px',
                }}>
                  One pool of credits for your whole firm.
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: '20px' }}>
                  Vyas runs on credits, held at the organization level. Every user and every workspace in your firm draws from the same shared pool, so you&apos;re never penalized for adding a colleague or showing a matter to a client.
                </p>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                  Credits are consumed when the system does real work for you: building a chronology, running a risk analysis, talking to an AI Associate, processing a document. Lighter tasks cost less; heavier AI work costs a little more. You can always top up if you need a burst, and top-up credits carry forward until you use them.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={200}>
              <div style={{
                background: 'var(--cream-surface)',
                border: '1px solid #E0D4B8',
                borderRadius: '16px',
                padding: '36px',
              }}>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>
                  CREDIT PACKS
                </div>
                <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '24px', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '16px' }}>
                  Need more in a busy month? Top up anytime.
                </h3>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: '20px' }}>
                  Add credit packs on top of any plan, in blocks of 1,000 credits. Packs sit on top of your monthly allocation and carry forward until you use them — so nothing you pay for goes to waste.
                </p>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(200, 168, 75, 0.08)', border: '1px solid rgba(200, 168, 75, 0.25)', borderRadius: '6px', padding: '8px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', color: 'var(--navy)', fontWeight: 600 }}>
                  ✦ Top up in 1,000 credit blocks
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* PLANS GRID */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '80px', alignItems: 'stretch' }}>
            {plans.map((plan, i) => (
              <div
                key={i}
                style={{
                  position: 'relative',
                  background: plan.bg,
                  border: plan.borderStyle,
                  borderRadius: '16px',
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: plan.highlight ? '0 12px 40px rgba(0,0,0,0.15), 0 0 20px rgba(200,168,75,0.15)' : 'none',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
              >
                {plan.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '24px',
                    background: 'var(--gold)',
                    color: '#080E1A',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: '20px',
                    letterSpacing: '0.05em',
                  }}>
                    {plan.badge}
                  </div>
                )}

                <div style={{ marginBottom: '6px', fontFamily: 'Manrope, sans-serif', fontSize: '12px', fontWeight: 700, color: plan.highlight ? '#F0D98F' : 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {plan.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '12px' }}>
                  <span style={{ fontFamily: '"Playfair Display", serif', fontSize: '42px', fontWeight: 700, color: plan.highlight ? '#FFFFFF' : 'var(--text-dark)', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: plan.highlight ? '#A8B8D0' : 'var(--text-dim)' }}>{plan.period}</span>
                </div>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', color: plan.highlight ? '#A8B8D0' : 'var(--text-dim)', marginBottom: '32px', lineHeight: 1.5 }}>
                  {plan.subtitle}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '40px', flexGrow: 1 }}>
                  {plan.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <span style={{ color: 'var(--gold)', fontSize: '14px', flexShrink: 0, marginTop: '2px' }}>✓</span>
                      <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: plan.highlight ? '#FFFFFF' : 'var(--text-dark)', lineHeight: 1.4 }}>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '10px',
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    ...(plan.ctaStyle === 'gold-filled' ? { background: 'var(--gold)', color: '#080E1A', border: 'none' }
                      : plan.ctaStyle === 'outline-navy' ? { background: 'transparent', color: 'var(--navy)', border: '1px solid var(--navy)' }
                      : { background: 'transparent', color: 'var(--gold)', border: '1px solid var(--gold)' }),
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    if (plan.ctaStyle === 'gold-filled') el.style.background = 'var(--gold-hover)';
                    else if (plan.ctaStyle === 'outline-navy') el.style.background = 'rgba(28,47,84,0.06)';
                    else if (plan.ctaStyle === 'outline-gold') el.style.background = 'rgba(200,168,75,0.08)';
                    el.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    if (plan.ctaStyle === 'gold-filled') el.style.background = 'var(--gold)';
                    else if (plan.ctaStyle === 'outline-navy') el.style.background = 'transparent';
                    else if (plan.ctaStyle === 'outline-gold') el.style.background = 'transparent';
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* WHAT USES CREDITS */}
          <div style={{ background: 'var(--cream-surface)', border: '1px solid #E0D4B8', borderRadius: '16px', padding: '48px', marginBottom: '80px' }}>
            <ScrollReveal>
              <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>CREDIT CONSUMPTION</div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text-dark)',
                marginBottom: '16px',
              }}>
                Clear about what costs what.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: '32px' }}>
                You&apos;re never charged for adding people or creating workspaces. Credits are only used when the system does AI or processing work for you. Here&apos;s roughly how it breaks down, lighter work is cheaper, heavier AI work costs a little more:
              </p>
            </ScrollReveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {creditUsage.map((item, idx) => (
                <ScrollReveal key={idx} delay={200 + idx * 50}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.5fr',
                    paddingBottom: '16px',
                    borderBottom: idx < creditUsage.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--navy)' }}>
                      {item.action}
                    </span>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'var(--text-dim)', lineHeight: 1.5 }}>
                      — {item.cost}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* FAQ SECTION */}
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <ScrollReveal>
              <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--gold)', marginBottom: '16px' }}>FAQ</div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text-dark)',
                textAlign: 'center',
                marginBottom: '40px',
              }}>
                Frequently Asked Questions
              </h2>
            </ScrollReveal>

            <div style={{ background: 'var(--cream-surface)', border: '1px solid #E0D4B8', borderRadius: '12px', overflow: 'hidden' }}>
              {faqs.map((faq, i) => (
                <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid #E0D4B8' : 'none' }}>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '20px 28px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', fontWeight: 600, color: 'var(--text-dark)' }}>{faq.q}</span>
                    <span style={{ fontSize: '18px', color: 'var(--gold)', transition: 'transform 0.2s', transform: open === i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                  </button>
                  <div style={{
                    maxHeight: open === i ? '150px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease',
                  }}>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'var(--text-dim)', padding: '0 28px 20px', lineHeight: 1.6 }}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section style={{
        background: 'var(--dark-bg)',
        padding: '120px 80px',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 600px 400px at 50% 40%, rgba(200,168,75,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '24px' }}>GET STARTED</div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(32px, 4.5vw, 48px)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              marginBottom: '32px',
            }}>
              Start free. Grow when you&apos;re ready.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '15px', fontWeight: 700,
                color: '#080E1A', background: 'var(--gold)', border: 'none',
                borderRadius: '8px', padding: '16px 40px', cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'var(--gold-hover)'; el.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'var(--gold)'; el.style.transform = 'translateY(0)'; }}
              >
                Start free
              </button>
              <button style={{
                fontFamily: 'Manrope, sans-serif', fontSize: '15px', fontWeight: 600,
                color: '#A8B8D0', background: 'transparent', border: '1px solid var(--border)',
                borderRadius: '8px', padding: '16px 36px', cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#EEF2F8'; el.style.borderColor = 'rgba(255,255,255,0.2)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#A8B8D0'; el.style.borderColor = 'var(--border)'; }}
              >
                Talk to the team about the Charter Program
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
