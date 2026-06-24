'use client';

import dynamic from 'next/dynamic';
import ScrollReveal from '../components/ScrollReveal';

const Navbar = dynamic(() => import('../components/Navbar'), { ssr: false });
const Footer = dynamic(() => import('../components/Footer'), { ssr: false });

export default function About() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '60vh',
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
            <div className="eyebrow" style={{ justifyContent: 'center', color: 'var(--gold)', marginBottom: '24px' }}>ABOUT US</div>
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
              We&apos;re building the system Indian law has been working without.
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
              Every other profession got its software. Law got a folder of PDFs and a group chat. Vyas is changing that — starting with the firms doing the hardest, highest-stakes work in the country.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── ORIGIN ── */}
      <section style={{
        background: 'var(--cream-bg)',
        padding: '120px 80px 100px',
        clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
        marginTop: '-60px',
        paddingTop: '140px',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>THE ORIGIN</div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              color: 'var(--text-dark)',
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              marginBottom: '32px',
            }}>
              It started with a simple, annoying truth.
            </h2>
          </ScrollReveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <ScrollReveal delay={150}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                A lawyer&apos;s most valuable asset, their judgment, their history with a matter, the way they read a clause has almost nowhere to live.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                It sits in their head, their inbox, their personal laptop. When they&apos;re in the room, the firm is brilliant. When they&apos;re not, the firm is searching a Drive folder.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={250}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                We looked at this and asked a question that turned out to be much bigger than it sounded: what if legal documents worked more like code than like paper? Addressable. Versioned. Structured so that a machine could genuinely understand them, and a person could genuinely trust the result.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div style={{ borderLeft: '3px solid var(--gold)', paddingLeft: '24px', margin: '16px 0' }}>
                <p style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', fontStyle: 'italic', color: 'var(--navy)', lineHeight: 1.6, fontWeight: 500 }}>
                  That question became LDX, a file format built specifically for legal work. And LDX became Vyas: a system that holds a firm&apos;s entire intelligence and makes it usable by everyone in it.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── DIFFERENT ── */}
      <section style={{
        background: 'var(--dark-bg)',
        padding: '120px 80px',
        clipPath: 'polygon(0 0, 100% 4%, 100% 100%, 0 100%)',
        marginTop: '-60px',
        paddingTop: '140px',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>THE APPROACH</div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 700,
              color: 'var(--text-light)',
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              marginBottom: '32px',
            }}>
              Most legal AI is a chatbot bolted onto a search bar. This isn&apos;t that.
            </h2>
          </ScrollReveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <ScrollReveal delay={150}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                The reason generic AI fails in law is simple: it guesses. It reads a prompt, predicts plausible text, and sometimes invents a case that never existed. In a profession where one wrong citation can lose a client or a matter, plausible isn&apos;t good enough.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                Vyas takes a different path. We structure the document first, then let AI work on top of that structure. The intelligence is grounded in your actual files, clause by clause. The result is a system that&apos;s fast and trustworthy — not one at the expense of the other.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={250}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                That structured layer is also what makes everything else possible: instant synopses, automatic chronologies, risk analysis with real citations, and a marketplace where lawyers can package and sell their own expertise.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── TEAM & FUTURE ── */}
      <section style={{
        background: 'var(--cream-bg)',
        padding: '120px 80px 100px',
        clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
        marginTop: '-60px',
        paddingTop: '140px',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
          {/* Who We Are */}
          <div>
            <ScrollReveal>
              <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>WHO WE ARE</div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text-dark)',
                marginBottom: '20px',
              }}>
                A team that knows both sides of the problem.
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: '16px' }}>
                Vyas is built by engineers who&apos;ve shipped serious systems and lawyers who&apos;ve lived the daily reality we&apos;re fixing. That combination matters more than it sounds. The product isn&apos;t an engineer&apos;s guess at what law needs, and it isn&apos;t a lawyer&apos;s wish list an engineer couldn&apos;t build.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: '16px', fontWeight: 600 }}>
                It&apos;s the overlap and that&apos;s where the useful stuff lives.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                We work closely with practicing litigators and corporate lawyers who pressure-test every decision against how firms actually operate: how matters really get staffed, how tools really get bought, what &quot;good enough&quot; actually means when you&apos;re walking into a hearing.
              </p>
            </ScrollReveal>
          </div>

          {/* Where We're Going */}
          <div>
            <ScrollReveal>
              <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: '16px' }}>WHERE WE&apos;RE GOING</div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h3 style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: '28px',
                fontWeight: 700,
                color: 'var(--text-dark)',
                marginBottom: '20px',
              }}>
                The intelligence layer for Indian law, and then beyond it.
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: '16px' }}>
                We started where the need is sharpest: firms drowning in documents, losing knowledge every time someone leaves, doing high-stakes work on infrastructure that hasn&apos;t changed in decades.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75, marginBottom: '16px' }}>
                But the ambition is bigger. LDX can become the way legal documents are structured, period. The marketplace can become the place legal expertise is built, shared, and rewarded. And the languages, the practice areas, and the markets all expand from there.
              </p>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', lineHeight: 1.75, fontStyle: 'italic' }}>
                We&apos;re early. That&apos;s the point. The firms that build on Vyas now help shape what it becomes.
              </p>
            </ScrollReveal>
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
            <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '24px' }}>PARTNERSHIP</div>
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
              Come build the early version with us.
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
                Request early access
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
                Get in touch
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
