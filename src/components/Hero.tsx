"use client";

import { useEffect, useState } from 'react';

const Hero = () => {
    const [parallax, setParallax] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            setParallax({ x, y });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="relative min-h-screen pt-24 flex items-center overflow-hidden grid-bg pb-10" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '96px',
            paddingBottom: '40px'
        }}>
            <div className="container-max px-desktop w-full items-center relative z-10" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '48px',
                alignItems: 'center'
            }}>
                <div className="space-y-8" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <div className="inline-block px-4 py-1 rounded-full bg-vibrant-orange/10 border border-vibrant-orange/20" style={{
                        display: 'inline-block',
                        padding: '4px 16px',
                        background: 'rgba(244, 129, 31, 0.1)',
                        border: '1px solid rgba(244, 129, 31, 0.2)',
                        borderRadius: 'var(--radius-full)',
                        width: 'fit-content'
                    }}>
                        <span className="text-label-mono text-vibrant-orange text-[12px] uppercase tracking-widest" style={{
                            fontSize: '11px',
                            letterSpacing: '0.15em',
                            color: 'var(--vibrant-orange)'
                        }}>Pioneering Artificial General Intelligence</span>
                    </div>

                    <h1 className="font-headline-lg text-[64px] leading-[1.1]" style={{
                        fontSize: '64px',
                        lineHeight: 1.1,
                        color: 'var(--text-primary)'
                    }}>
                        Building Beneficial <span style={{ display: 'block' }}>AGI <span className="font-accent-serif italic text-vibrant-orange text-[56px] opacity-90" style={{
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            color: 'var(--vibrant-orange)',
                            fontSize: '56px',
                            opacity: 0.9
                        }}>for Humanity</span></span>
                    </h1>

                    <p className="text-body-lg text-on-surface-variant max-w-lg" style={{
                        fontSize: '18px',
                        color: 'var(--on-surface-variant)',
                        maxWidth: '512px'
                    }}>
                        iCog Labs develops rigorous, open, and human-centered AGI systems that connect foundational research with real-world deployment and meaningful impact.
                    </p>

                    <div className="flex gap-4" style={{ display: 'flex', gap: '16px' }}>
                        <button className="px-8 py-4 bg-vibrant-orange text-white rounded-full font-bold hover:scale-105 transition-transform" style={{
                            padding: '16px 32px',
                            background: 'var(--vibrant-orange)',
                            color: '#000',
                            borderRadius: 'var(--radius-full)',
                            fontWeight: 'bold',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                            Explore Labs
                        </button>
                        <button className="px-8 py-4 border border-white rounded-full font-bold hover:bg-white/5 transition-colors" style={{
                            padding: '16px 32px',
                            border: '1px solid var(--on-surface-variant)',
                            background: 'transparent',
                            color: 'var(--text-primary)',
                            borderRadius: 'var(--radius-full)',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}>
                            Research Docs
                        </button>
                    </div>
                </div>

                <div className="relative group" style={{ position: 'relative' }}>
                    <div className="absolute -inset-4 bg-vibrant-orange/5 blur-3xl rounded-full" style={{
                        position: 'absolute',
                        inset: '-16px',
                        background: 'rgba(244, 129, 31, 0.05)',
                        filter: 'blur(64px)',
                        borderRadius: '50%'
                    }}></div>
                    <img
                        alt="Complex neural network visualization"
                        className="w-full h-auto rounded-lg relative z-10"
                        src="https://lh3.googleusercontent.com/aida/AP1WRLtnhhP3vSvpyR_yP7vMhwXwNR5hoPHeA2SBOsSFzvY0gkApD1SBQpdkT89Vz0zvRE3d00tOZaiJxZaorAzHRER6_2tlRhDSoynGbVK9qx8R77Mrz728hlvA4Rj8qQSO4uQXQPKPWCg5UeDSbQiRdWtfIv2tsN9crZyYmDfVw3W9NAoOomzHvJl0Bv2ICcYe-eAwBVI4QJAAxG_bq7F2F1NksIcXRUEh3ND4eMtfdiTdqHFTOw9ErJZe65mU"
                        style={{ width: '100%', height: 'auto', borderRadius: '8px', position: 'relative', zIndex: 10 }}
                    />

                    {/* Stat Badges Card */}
                    <div
                        className="glass-card shadow-2xl"
                        style={{
                            padding: '24px',
                            borderRadius: '1rem',
                            position: 'absolute',
                            bottom: '48px',
                            left: '-48px',
                            zIndex: 20,
                            width: '256px',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            transform: `translate(${parallax.x}px, ${parallax.y}px)`,
                            transition: 'transform 0.1s ease-out'
                        }}
                    >
                        <div className="flex items-center justify-between mb-4 border-b border-outline-variant/15 pb-4" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '16px',
                            borderBottom: '1px solid rgba(85, 68, 52, 0.15)',
                            paddingBottom: '16px'
                        }}>
                            <div>
                                <div style={{ color: 'var(--vibrant-orange)', fontSize: '24px', fontWeight: 'bold' }}>2013</div>
                                <div className="text-label-mono" style={{ color: 'var(--on-surface-variant)', fontSize: '10px', textTransform: 'uppercase' }}>Established</div>
                            </div>
                            <div style={{ height: '40px', width: '1px', background: 'rgba(85, 68, 52, 0.2)' }}></div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: 'var(--text-primary)', fontSize: '24px', fontWeight: 'bold' }}>AGI</div>
                                <div className="text-label-mono" style={{ color: 'var(--on-surface-variant)', fontSize: '10px', textTransform: 'uppercase' }}>Core Focus</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--on-surface-variant)' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--vibrant-orange)', fontSize: '14px' }}>verified</span>
                            Deep Technical Excellence
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
