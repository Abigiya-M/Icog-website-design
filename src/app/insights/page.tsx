"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function InsightsPage() {
    return (
        <main style={{ background: 'var(--background)', color: 'var(--on-surface)' }}>
            <Navbar />

            <div className="container-max px-desktop" style={{ paddingTop: '128px', paddingBottom: '96px' }}>
                {/* Hero Section */}
                <section style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    gap: 'var(--gutter)',
                    alignItems: 'center',
                    marginBottom: '96px',
                    position: 'relative'
                }}>
                    <div style={{ gridColumn: 'span 12' }} className="md:col-span-6">
                        <div style={{
                            display: 'inline-block',
                            padding: '4px 12px',
                            background: 'rgba(255, 192, 130, 0.1)',
                            border: '1px solid rgba(255, 192, 130, 0.2)',
                            color: 'var(--primary)',
                            borderRadius: 'var(--radius-full)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '14px',
                            marginBottom: '24px'
                        }}>
                            THOUGHT LEADERSHIP
                        </div>
                        <h1 className="text-display-lg" style={{ marginBottom: '24px', lineHeight: '1.1' }}>
                            Insights
                        </h1>
                        <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', maxWidth: '512px' }}>
                            Critical perspectives on the evolution of Artificial General Intelligence and its profound implications for the future of the African continent.
                        </p>
                        <div style={{ marginTop: '48px', display: 'flex', gap: '16px' }}>
                            <div style={{ width: '48px', height: '48px', background: 'var(--primary-container)', borderRadius: '4px' }}></div>
                            <div style={{ width: '48px', height: '48px', border: '1px solid rgba(85, 68, 52, 0.3)', borderRadius: '4px' }}></div>
                            <div style={{ width: '48px', height: '48px', background: 'rgba(255, 192, 130, 0.2)', borderRadius: '4px' }}></div>
                        </div>
                    </div>

                    <div style={{ display: 'none', gridColumn: 'span 6', height: '384px', position: 'relative' }} className="md:block">
                        {/* Coordinate Grid Visual */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            border: '1px solid rgba(85, 68, 52, 0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{ width: '100%', height: '1px', background: 'rgba(85, 68, 52, 0.15)', position: 'absolute', top: '50%' }}></div>
                            <div style={{ height: '100%', width: '1px', background: 'rgba(85, 68, 52, 0.15)', position: 'absolute', left: '50%' }}></div>
                            {/* Abstract Orange Blocks */}
                            <div style={{ position: 'absolute', top: '25%', left: '33.33%', width: '64px', height: '64px', background: 'rgba(244, 129, 31, 0.8)', backdropFilter: 'blur(12px)' }}></div>
                            <div style={{ position: 'absolute', bottom: '25%', right: '25%', width: '96px', height: '96px', border: '2px solid var(--primary)' }}></div>
                            <div style={{ position: 'absolute', top: '50%', right: '33.33%', width: '32px', height: '32px', background: 'var(--surface-container-highest)' }}></div>
                        </div>
                    </div>
                </section>

                {/* Category Filter Bar */}
                <section style={{ marginBottom: '48px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                        <button className="btn-vibrant" style={{ padding: '8px 24px' }}>All</button>
                        {['AI', 'News', 'AGI'].map(cat => (
                            <button key={cat} style={{
                                border: '1px solid rgba(85, 68, 52, 0.3)',
                                color: 'var(--on-surface-variant)',
                                padding: '8px 24px',
                                borderRadius: 'var(--radius-full)',
                                background: 'transparent',
                                fontFamily: 'var(--font-mono)',
                                cursor: 'pointer',
                                transition: 'border-color 0.3s'
                            }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(85, 68, 52, 0.3)'}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Featured Article */}
                <section style={{ marginBottom: '96px' }}>
                    <div
                        className="glass-card"
                        style={{
                            borderRadius: 'var(--radius-default)',
                            overflow: 'hidden',
                            display: 'grid',
                            gridTemplateColumns: 'repeat(5, 1fr)',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255, 192, 130, 0.4)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(163, 141, 122, 0.15)'}
                    >
                        <div style={{ gridColumn: 'span 5' }} className="md:col-span-3">
                            <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                                    <span className="text-label-mono" style={{ color: 'var(--primary)' }}>FEATURED ARTICLE</span>
                                    <span style={{ width: '48px', height: '1px', background: 'rgba(85, 68, 52, 0.3)' }}></span>
                                    <span className="text-label-mono" style={{ color: 'var(--on-surface-variant)' }}>OCT 2024</span>
                                </div>
                                <h2 className="text-headline-lg" style={{ marginBottom: '24px', transition: 'color 0.3s' }}>Beyond the Hype: The Reality of AGI</h2>
                                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px' }}>
                                    In this comprehensive analysis, Hruy Tsegaye dissects the current landscape of artificial intelligence, moving past the marketing noise to examine the true technical milestones and ethical hurdles facing the global research community.
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: 'var(--surface-container-high)',
                                        border: '1px solid rgba(85, 68, 52, 0.3)',
                                        overflow: 'hidden'
                                    }}>
                                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwdDtNULcGazEmonilUhth56xi78ENpLekBIQyA7h7iRCleHK-fzhDsuspVFvAGXs2YXrdcOgPwVAGE8m8_Gfx7pX09YDKT6iYS90qAklkmYjedHFPx0AOEVwTNZtDleMUvAANShJ82NHGd_xPffHjglzTsyS__Gx_jX6WC9qBwRAFHlWXueBUXoyXDvoF7rlllzl6oJYn1GOscDPGG0b_MRD-2B41j6bmDfTBdsG5M-m8Il2G6o99UnAb1_b_hOXPCfUZb5fxOIKo" alt="Hruy Tsegaye" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--on-surface)' }}>Hruy Tsegaye</p>
                                        <p style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>Lead Researcher</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ gridColumn: 'span 5', position: 'relative', height: '256px', background: 'rgba(255, 192, 130, 0.05)' }} className="md:col-span-2 md:h-full">
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'radial-gradient(#ff9900 1.5px, transparent 1.5px)',
                                backgroundSize: '12px 12px',
                                opacity: 0.1
                            }}></div>
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyItems: 'center', padding: '48px' }}>
                                <div style={{ width: '100%', height: '100%', border: '1px solid rgba(255, 192, 130, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCKtl2RePNcckPQqGzhEWwbhh15JCj9U6daXU0WttkAM1kyYOqWJW_6f7Z2dwCz5hPOFW0-gldIufG0DARTln-hVPvzP0pYVnSC1aqmZHxa-tSrQxTyGJXlHi763trwaOWuX1zzDOYuYgySMX_N1fquHGoTe_Xwv4-I2DbyfqL3U4MToxafxzWH0zCYzLLZrKbrkZBwGuk_CtKc1PYqCjWonfPrGm2eE2Vyn7Nvt1B0Dmt_nQhpHxski6pqE1W0_nOfhYZyOVMsTTu" alt="Tech Visual" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', opacity: 0.6, transition: 'all 0.5s' }} className="hover:grayscale-0 hover:opacity-100" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Article Grid */}
                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 'var(--gutter)', marginBottom: '96px' }} className="md:grid-cols-3">
                    {[
                        { tag: "AI & LANGUAGE", date: "Sept 12, 2024", title: "The Pen is No Longer Mightier", desc: "Exploring how Large Language Models are redefining the essence of human creativity and technical documentation in the research space.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZeREdnK7xgjd893ylEHwNHNizp26U0xnm9GbBSZ3PZc-GQxWXd29hNDlYGY9J3OaClaQetAS86yg1UdXTEmPLxbCtzNqld6GDSt3HLr4j4AMJ5Xf7E-RVPZ9yTFwTskbbK6-KlBrSSGPocgBFtWkYN1SBamrj9uCp1ht0fzaNLNzE68qUxKiEz0LEQhqwVn-ki6PDb30hV0bh1cuUZsss573LJYXTV7eBAbVLCrtWEa18YxGODAQKY4QoKnAE2USvn_892AvLN-OZ", author: "iCog Research" },
                        { tag: "ETHICS", date: "Aug 28, 2024", title: "Just Don't Touch My Coffee", desc: "A playful yet serious look at agentic autonomy and the boundaries of robotic assistance in the everyday laboratory environment.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnW-_223ksf9KeQXMTuSkJx6jD4fIO8kk6t8G3Sjx9gravAOd2agGdYJ5I4BUi-N9BPoy4dK85UKOqMxFueAxHPcKD3PiGFOyvuJVJTzFXFL2ja_arFuHf2_2_mVOYW7WQOzyXqbSRzFc1ZvTdEiivTlz3IGto9-NWHO8oCGQQH-R9egDea3IZIBDQXGpW8yZoJctOdqeuDVxXVs5fuZT9mCPRuoaLp6qpNF8Cy96sjGoAzBTunIAFvQnsiHR1A0h6_zY-YrOx4k1_", author: "Ammanuel F." },
                        { tag: "SPECULATIVE", date: "July 15, 2024", title: "10 Years in the Future", desc: "Predicting the socio-economic impact of localized AGI models on the Horn of Africa over the next decade.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvgRxVn9q3WBWclntT2bCg-wf7uDWF1V15CeKnspPYJcelYJPmRn3abC2vhA-JRhW5YkF7R3wBCnnAKDSgKvurGO-mIrFlyeszETaxcm-RRIanWvxHpX9fkMvEmti0gDagj-amzojWPghHGUG9oWWF_-wTEKqkPEJVqDDZqbZOliojUOHLTqYWWU2Csyi90ZxNvwT9OTgEmdu9GWL5FS2YfVvA-b_xeK7o-304VbzjEnEnf1zSE7BDd29AhXRatv_F7oSIXWhUgRlh", author: "Getnet Aseffa" }
                    ].map((art, idx) => (
                        <article
                            key={idx}
                            className="glass-card"
                            style={{
                                borderRadius: 'var(--radius-default)',
                                display: 'flex',
                                flexDirection: 'column',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255, 192, 130, 0.3)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(163, 141, 122, 0.15)'}
                        >
                            <div style={{ height: '192px', overflow: 'hidden', position: 'relative' }}>
                                <img src={art.img} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', transition: 'all 0.3s' }} onMouseEnter={e => e.currentTarget.style.filter = 'grayscale(0%)'} onMouseLeave={e => e.currentTarget.style.filter = 'grayscale(100%)'} />
                                <div style={{
                                    position: 'absolute',
                                    top: '16px',
                                    left: '16px',
                                    background: 'rgba(19, 19, 19, 0.8)',
                                    backdropFilter: 'blur(4px)',
                                    padding: '4px 12px',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '10px',
                                    fontFamily: 'var(--font-mono)',
                                    color: 'var(--primary)',
                                    border: '1px solid rgba(255, 192, 130, 0.2)'
                                }}>{art.tag}</div>
                            </div>
                            <div style={{ padding: '32px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <p style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--on-surface-variant)', marginBottom: '16px', textTransform: 'uppercase' }}>{art.date}</p>
                                <h3 className="text-headline-md" style={{ marginBottom: '16px', transition: 'color 0.3s' }}>{art.title}</h3>
                                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px' }}>{art.desc}</p>
                                <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid rgba(85, 68, 52, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--on-surface)' }}>By {art.author}</span>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateX(8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>arrow_forward</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>

                {/* Newsletter CTA */}
                <section style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-default)',
                    overflow: 'hidden',
                    background: 'var(--primary)',
                    padding: '64px 32px'
                }} className="md:px-96">
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: 'radial-gradient(#ff9900 1.5px, transparent 1.5px)',
                        backgroundSize: '12px 12px',
                        opacity: 0.2
                    }}></div>
                    <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', gap: '48px' }} className="md:flex-row">
                        <div style={{ maxWidth: '448px', textAlign: 'center' }} className="md:text-left">
                            <h2 className="text-headline-lg" style={{ color: 'var(--on-primary-container)', marginBottom: '16px' }}>Stay current with iCog&apos;s thinking.</h2>
                            <p className="text-body-md" style={{ color: 'rgba(101, 58, 0, 0.8)' }}>
                                Join 5,000+ researchers and visionaries receiving our bi-weekly dispatch on the state of AGI.
                            </p>
                        </div>
                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }} className="md:flex-row md:w-auto">
                            <input
                                type="email"
                                placeholder="researcher@lab.ai"
                                style={{
                                    background: 'rgba(44, 22, 0, 0.1)',
                                    border: 'none',
                                    borderBottom: '2px solid rgba(44, 22, 0, 0.3)',
                                    color: 'var(--on-primary-fixed)',
                                    padding: '12px 16px',
                                    borderRadius: '4px 4px 0 0',
                                    width: '100%',
                                    fontFamily: 'var(--font-mono)'
                                }}
                                className="md:w-80"
                            />
                            <button
                                style={{
                                    background: 'var(--on-primary-container)',
                                    color: 'var(--primary-fixed)',
                                    padding: '12px 32px',
                                    borderRadius: 'var(--radius-full)',
                                    fontFamily: 'var(--font-mono)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'black'; e.currentTarget.style.color = 'white'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'var(--on-primary-container)'; e.currentTarget.style.color = 'var(--primary-fixed)'; }}
                            >
                                SUBSCRIBE
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
