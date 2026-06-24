'use client';

const trustCols = [
  {
    num: '01',
    heading: 'You stay in control.',
    body: 'Vyas drafts, analyzes, and surfaces — but a qualified lawyer reviews and owns every output before it goes anywhere. Human-in-the-loop isn\'t a feature we added; it\'s how the product is built.',
  },
  {
    num: '02',
    heading: 'Your data is yours.',
    body: 'Vyas acts as your data fiduciary. Client files aren\'t used to train anyone else\'s model, and clause-level access controls mean information never leaks across matters or workspaces.',
  },
  {
    num: '03',
    heading: 'No hallucinated law.',
    body: 'Because Vyas works on top of your structured documents, not a generic model guessing from memory, answers are grounded in your actual files, with citations back to the source.',
  },
];

export default function TrustSection() {
  return (
    <section
      id="about"
      style={{
        background: 'var(--green-bg)',
        padding: '120px 80px 100px',
        clipPath: 'polygon(0 4%, 100% 0, 100% 100%, 0 100%)',
        marginTop: '-60px',
        paddingTop: '140px',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>BUILT FOR HOW LAWYERS ACTUALLY WORK</div>
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(32px, 4vw, 46px)', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            Built for how lawyers<br />actually have to work.
          </h2>
        </div>

        {/* 3-column trust */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', marginBottom: '64px' }}>
          {trustCols.map((col, i) => (
            <div key={i}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: 'var(--gold)', marginBottom: '12px', letterSpacing: '0.05em' }}>
                {col.num}
              </div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: '18px', fontWeight: 800, color: '#FFFFFF', marginBottom: '12px' }}>
                {col.heading}
              </h3>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: '#A8B8D0', lineHeight: 1.75 }}>
                {col.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
