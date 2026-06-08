"use client";

const capabilities = [
    { title: 'Computer Vision', description: 'Perception systems for inspection, recognition, and scene understanding across complex environments.', icon: 'visibility' },
    { title: 'Language Technology', description: 'NLP and speech systems for multilingual contexts and African languages at production scale.', icon: 'language' },
    { title: 'Bioinformatics', description: 'Data-intensive modeling for biology and health research with advanced computational methods.', icon: 'dns' },
    { title: 'Robotics Platforms', description: 'Autonomy and edge intelligence for real environments with robust sensor integration.', icon: 'smart_toy' },
    { title: 'Applied AI Systems', description: 'Production-grade tools and pipelines for partners and large-scale cognitive architectures.', icon: 'hub' },
    { title: 'Trusted AI Infrastructure', description: 'Monitoring, safety, and reliability layers ensuring AI systems operate as intended.', icon: 'security' }
];

const Capabilities = () => {
    return (
        <section style={{ padding: '96px 0', background: 'var(--capabilities-bg)', color: 'var(--capabilities-text)' }}>
            <div className="container-max px-desktop">
                <div style={{ marginBottom: '64px' }}>
                    <span className="text-vibrant-orange font-label-mono text-xs uppercase tracking-widest" style={{
                        color: 'var(--vibrant-orange)',
                        fontSize: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em'
                    }}>— WHAT WE BUILD</span>
                    <h2 className="text-headline-lg mt-4" style={{ marginTop: '16px', fontSize: '40px', fontWeight: 700 }}>Core Capabilities</h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '32px'
                }}>
                    {capabilities.map((cap, i) => (
                        <div key={i} style={{
                            background: 'var(--capabilities-card-bg)',
                            padding: '32px',
                            borderRadius: '1rem',
                            border: '1px solid var(--capabilities-card-border)',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px'
                        }} onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)')}
                            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--vibrant-orange)', fontSize: '32px' }}>{cap.icon}</span>
                            <div>
                                <h3 className="text-headline-md" style={{ marginBottom: '12px', color: 'var(--capabilities-text)' }}>{cap.title}</h3>
                                <p className="text-body-md" style={{ color: 'var(--on-secondary-fixed-variant)', fontSize: '16px' }}>{cap.description}</p>
                            </div>
                            <a href="#" className="font-bold uppercase text-sm flex items-center gap-2" style={{
                                color: 'var(--vibrant-orange)',
                                fontWeight: 'bold',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginTop: 'auto'
                            }}>
                                LEARN MORE <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Capabilities;
