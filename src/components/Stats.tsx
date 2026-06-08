"use client";

const Stats = () => {
    const stats = [
        { value: '10+', label: 'Years AGI Research' },
        { value: '6', label: 'Technical Domains' },
        { value: '4+', label: 'Global Partners' },
        { value: '∞', label: 'AGI Pursuit' }
    ];

    return (
        <section style={{ padding: '120px 0', background: 'var(--section-alt-bg)', position: 'relative', overflow: 'hidden' }}>
            <div className="grid-bg" style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', opacity: 0.1 }}></div>
            <div className="container-max px-desktop relative z-10" style={{ position: 'relative', zIndex: 10 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '48px',
                    marginBottom: '80px'
                }}>
                    {stats.map((stat, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                            <div style={{
                                fontSize: '96px',
                                fontWeight: 600,
                                color: 'var(--vibrant-orange)',
                                lineHeight: 1,
                                marginBottom: '16px',
                                fontFamily: 'var(--font-hanken)'
                            }}>
                                {stat.value}
                            </div>
                            <div className="text-label-mono" style={{
                                color: 'var(--text-secondary)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontSize: '14px',
                                fontWeight: 600
                            }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                    <button className="pill-active" style={{
                        display: 'inline-flex',
                        padding: '24px 64px',
                        border: '1.5px solid var(--vibrant-orange)',
                        color: 'var(--vibrant-orange)',
                        background: 'transparent',
                        borderRadius: '16px',
                        fontSize: '18px',
                        fontWeight: 700,
                        fontFamily: 'var(--font-hanken)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '16px',
                        cursor: 'pointer',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }} onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(244, 129, 31, 0.05)';
                        e.currentTarget.style.boxShadow = '0 0 30px rgba(244, 129, 31, 0.15)';
                    }} onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        LEARN ABOUT OUR RESEARCH
                        <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_forward</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Stats;
