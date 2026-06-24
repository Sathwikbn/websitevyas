'use client';

import CountUp from './CountUp';
import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
} from '@/components/animate-ui/components/headless/accordion';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: '/ month',
    subtitle: 'For solo practitioners, early pilots, and small teams getting started.',
    creditCount: 4000,
    features: [
      'credits every month',
      'Full access to core features: storage, synopsis, chronology, risk analysis, AI Associates',
      'Organization-level credits — add as many users and workspaces as you like',
      'Designed so a genuine one- or two-lawyer practice can work on it, every day',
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
    creditCount: 14000,
    features: [
      'credits every month',
      'Everything in Free, with room for serious, regular use — research, repeated document processing, timelines, risk review across matters',
      'Organization-level credits shared across your whole team',
      'Top-up credit packs available when you need them, carried forward until used',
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
    creditCount: 15000,
    features: [
      'credits every month for six months',
      'Direct line to the team building the product',
      'Your feedback directly shapes the roadmap',
      'A front-row seat — and a say — in the early product',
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
    a: 'No. Credits belong to your organization, not to individuals. Add your whole team — and even invite clients to view a matter — without changing what you pay.',
  },
  {
    q: 'What happens when I run out of credits?',
    a: 'Running low? Top up anytime, or your allowance refreshes next cycle.',
  },
  {
    q: 'Can I use Vyas for free?',
    a: 'Yes. The Free plan includes 4,000 credits every month and full access to core features. A genuine small practice can run on it indefinitely.',
  },
  {
    q: 'Do top-up credits expire?',
    a: 'No. Credit packs carry forward until you use them.',
  },
  {
    q: 'How is this different from paying per seat?',
    a: "Per-seat pricing punishes you for growing your team. Vyas doesn't. You pay for the work the system does — so the cost tracks your actual usage, not your headcount.",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" style={{ background: 'var(--cream-bg)', padding: '120px 80px 100px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--gold)' }}>
            PRICING
          </div>
          <h2 style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '16px',
          }}>
            Simple, usage-based pricing.
          </h2>
          <p style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: '17px',
            color: 'var(--text-dim)',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}>
            Vyas is priced on what you actually use, not on how many seats you fill. You pay for the work the system does — not the number of people watching it happen.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '48px',
          alignItems: 'stretch',
        }}>
          {plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} />
          ))}
        </div>

        {/* FAQ Accordion */}
        <Accordion style={{
          background: 'var(--cream-surface)',
          border: '1px solid #E0D4B8',
          borderRadius: '12px',
          overflow: 'hidden',
          maxWidth: '800px',
          margin: '0 auto',
        }}>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid #E0D4B8' : 'none' }}>
              <AccordionButton
                showArrow
                style={{
                  padding: '20px 28px',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: 'var(--text-dark)',
                  textAlign: 'left',
                }}
              >
                {faq.q}
              </AccordionButton>
              <AccordionPanel>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  color: 'var(--text-dim)',
                  padding: '0 28px 20px',
                  lineHeight: 1.6,
                }}>
                  {faq.a}
                </p>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function PricingCard({ plan }: { plan: typeof plans[0] }) {
  const isDark = plan.highlight;

  return (
    <div
      id={plan.name.toLowerCase().includes('charter') ? 'charter' : undefined}
      style={{
        position: 'relative',
        background: plan.bg,
        border: plan.borderStyle,
        borderRadius: '16px',
        padding: '36px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.15), 0 0 20px rgba(200,168,75,0.15)' : 'none',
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

      <div style={{
        marginBottom: '6px',
        fontFamily: 'Manrope, sans-serif',
        fontSize: '12px',
        fontWeight: 700,
        color: isDark ? '#F0D98F' : 'var(--text-dim)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}>
        {plan.name}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '8px' }}>
        <span style={{
          fontFamily: 'Manrope, sans-serif',
          fontSize: '36px',
          fontWeight: 800,
          color: isDark ? '#FFFFFF' : 'var(--text-dark)',
          lineHeight: 1,
          letterSpacing: '-0.03em',
        }}>
          {plan.price}
        </span>
        <span style={{
          fontFamily: 'Manrope, sans-serif',
          fontSize: '14px',
          color: isDark ? '#A8B8D0' : 'var(--text-dim)',
        }}>
          {plan.period}
        </span>
      </div>

      <p style={{
        fontFamily: 'Manrope, sans-serif',
        fontSize: '13px',
        color: isDark ? '#A8B8D0' : 'var(--text-dim)',
        marginBottom: '28px',
        lineHeight: 1.5,
      }}>
        {plan.subtitle}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px', flexGrow: 1 }}>
        {plan.features.map((f, idx) => (
          <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <span style={{ color: 'var(--gold)', fontSize: '14px', flexShrink: 0, marginTop: '2px' }}>✓</span>
            <span style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: '14px',
              color: isDark ? '#FFFFFF' : 'var(--text-dark)',
              lineHeight: 1.4,
            }}>
              {idx === 0 ? (
                <><CountUp target={plan.creditCount} /> {f}</>
              ) : f}
            </span>
          </div>
        ))}
      </div>

      <button
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '10px',
          fontFamily: 'Manrope, sans-serif',
          fontSize: '14px',
          fontWeight: 700,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          ...(plan.ctaStyle === 'gold-filled'
            ? { background: 'var(--gold)', color: '#080E1A', border: 'none' }
            : plan.ctaStyle === 'outline-navy'
            ? { background: 'transparent', color: 'var(--navy)', border: '1px solid var(--navy)' }
            : { background: 'transparent', color: 'var(--gold)', border: '1px solid var(--gold)' }),
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          if (plan.ctaStyle === 'gold-filled')  el.style.background = 'var(--gold-hover)';
          else if (plan.ctaStyle === 'outline-navy') el.style.background = 'rgba(28,47,84,0.06)';
          else el.style.background = 'rgba(200,168,75,0.08)';
          el.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          if (plan.ctaStyle === 'gold-filled')  el.style.background = 'var(--gold)';
          else el.style.background = 'transparent';
          el.style.transform = 'translateY(0)';
        }}
      >
        {plan.cta}
      </button>
    </div>
  );
}
