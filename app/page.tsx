'use client';

import dynamic from 'next/dynamic';
import FeaturesSection from './components/FeaturesSection';
import TrustSection from './components/TrustSection';
import ClosingCTA from './components/ClosingCTA';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import LdxTerminal from './components/LdxTerminal';

const Navbar = dynamic(() => import('./components/Navbar'), { ssr: false });
const HeroSection = dynamic(() => import('./components/HeroSection'), { ssr: false });
const LadyJusticeScroll = dynamic(() => import('./components/LadyJusticeScroll'), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <HeroSection />

      {/* ── LADY JUSTICE SCROLL ANIMATION (Apple Style) ── */}
      <LadyJusticeScroll />

      {/* ── THE PROBLEM ── */}
      <section
        style={{
          background: 'var(--cream-bg)',
          clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
          marginTop: '-60px',
          padding: '160px 80px 120px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: 'var(--gold)' }}>THE PROBLEM</div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: 'var(--text-dark)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginBottom: '64px',
              maxWidth: '750px',
            }}>
              Legal knowledge is everywhere, and nowhere.
            </h2>
          </ScrollReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
          }}>
            {/* Left Column: List */}
            <div>
              <ScrollReveal delay={140}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-dark)',
                  marginBottom: '24px',
                  fontWeight: 600,
                }}>
                  Every firm runs on knowledge that isn&apos;t written down:
                </p>
              </ScrollReveal>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {[
                  "The strategy lives in a senior's head",
                  "The history lives in an email thread",
                  "The \"final\" draft is one of nine files called final_v3_FINAL",
                  "And when someone leaves, a piece of the firm leaves with them",
                ].map((bullet, i) => (
                  <ScrollReveal key={i} delay={180 + i * 60}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      padding: '18px 0',
                      borderBottom: i < 3 ? '1px solid rgba(0,0,0,0.07)' : 'none',
                    }}>
                      <span style={{ color: 'var(--gold)', fontSize: '10px', marginTop: '6px', flexShrink: 0 }}>●</span>
                      <p style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '16px',
                        color: 'var(--text-dim)',
                        lineHeight: 1.6,
                        margin: 0,
                      }}>
                        {bullet}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right Column: Paragraphs */}
            <div>
              <ScrollReveal delay={200}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-dim)',
                  marginBottom: '24px',
                }}>
                  It works, until a matter lands on a desk 20 minutes before it&apos;s needed, or an associate burns three days reading contracts before the first call.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={250}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-dim)',
                  marginBottom: '24px',
                }}>
                  The tools meant to fix this usually add to the problem. A new case-management system is one more thing to maintain. A generic AI tool hallucinates a citation and breaks trust in an afternoon.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-dim)',
                  marginBottom: '32px',
                }}>
                  Nothing actually holds the firm&apos;s intelligence in one place and makes it usable.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={350}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.75,
                  color: 'var(--navy)',
                }}>
                  That&apos;s the gap Vyas closes.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE SOLUTION ── */}
      <section
        style={{
          background: 'var(--dark-bg)',
          clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
          marginTop: '-60px',
          padding: '160px 80px 120px',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <ScrollReveal>
            <div className="eyebrow" style={{ color: 'var(--gold)' }}>THE SOLUTION</div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h2 style={{
              fontFamily: 'Manrope, sans-serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800,
              color: 'var(--text-light)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginBottom: '64px',
              maxWidth: '750px',
            }}>
              From scattered files to active intelligence.
            </h2>
          </ScrollReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '80px',
            alignItems: 'start',
          }}>
            {/* Left Column */}
            <div>
              <ScrollReveal delay={140}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-muted)',
                  marginBottom: '24px',
                }}>
                  Vyas is a legal-native AI system built on a proprietary file format: LDX.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={190}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '16px',
                  lineHeight: 1.75,
                  color: 'var(--text-muted)',
                  marginBottom: '24px',
                }}>
                  This re-engineers your documents into something the firm can actually use. Not a folder. A living, addressable archive where every clause, every date, and every version has a place, and where AI works on top without making things up.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={240}>
                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.75,
                  color: 'var(--gold)',
                }}>
                  It&apos;s the difference between storing your work and putting it to work.
                </p>
              </ScrollReveal>
            </div>

            {/* Right Column: Terminal */}
            <ScrollReveal delay={200}>
              <div style={{ position: 'sticky', top: '100px' }}>
                <LdxTerminal />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FeaturesSection />
      <TrustSection />
      <ClosingCTA />
      <Footer />
    </>
  );
}
