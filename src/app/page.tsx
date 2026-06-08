"use client";

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Capabilities from '@/components/Capabilities';
import ResearchNodes from '@/components/ResearchNodes';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      {/* Partners Bar */}
      <section style={{
        background: 'var(--surface-container-lowest)',
        padding: '48px 0',
        borderTop: '1px solid var(--navbar-border)',
        borderBottom: '1px solid var(--navbar-border)'
      }}>
        <div className="container-max px-desktop" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '32px'
        }}>
          <span className="text-label-mono" style={{ color: 'var(--on-surface-variant)', opacity: 0.5, fontSize: '12px', letterSpacing: '0.1em' }}>
            TRUSTED PARTNERS
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px' }}>
            {['SingularityNET', 'Novamente LLC', 'Biomind LLC', 'Humanity+'].map(partner => (
              <div key={partner} className="pill-active" style={{
                background: 'white',
                color: '#131313',
                padding: '12px 24px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 'bold',
                fontSize: '14px',
                minWidth: '120px',
                textAlign: 'center'
              }}>
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Capabilities />

      <ResearchNodes />

      <Stats />

      {/* Orange CTA Band */}
      <section style={{
        background: 'var(--vibrant-orange)',
        padding: '80px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.1 }}></div>
        <div className="container-max px-desktop" style={{ position: 'relative', zIndex: 10 }}>
          <h2 className="text-headline-lg" style={{ color: 'white', marginBottom: '40px', maxWidth: '672px' }}>
            Advancing the Frontier of Human-Centered AI Together
          </h2>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <button style={{
              padding: '16px 40px',
              border: '2px solid white',
              background: 'transparent',
              color: 'white',
              borderRadius: 'var(--radius-full)',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = 'var(--vibrant-orange)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'white';
            }}>
              View Publications
            </button>
            <button style={{
              padding: '16px 40px',
              border: '2px solid white',
              background: 'transparent',
              color: 'white',
              borderRadius: 'var(--radius-full)',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.color = 'var(--vibrant-orange)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'white';
            }}>
              GitHub Repository
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
