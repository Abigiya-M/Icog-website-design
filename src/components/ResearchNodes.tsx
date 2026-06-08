const nodes = [
    {
        type: 'RESEARCH',
        title: 'Neural-Symbolic Integration in AGI',
        description: 'Exploring the synthesis of connectionist and symbolic approaches to achieve robust reasoning.',
        color: '#d46b2a', // More saturated orange
        badgeColor: '#f4811f'
    },
    {
        type: 'WHITEPAPER',
        title: 'Multilingual NLP for African Dialects',
        description: 'Technical breakthroughs in zero-shot learning for under-represented linguistic frameworks.',
        color: '#1a8a75', // Teal
        badgeColor: '#00af8e'
    },
    {
        type: 'CASE STUDY',
        title: 'Cognitive Architectures in Robotics',
        description: 'Real-world deployment of autonomous agents in dynamic manufacturing environments.',
        color: '#2a3f6e', // Deep blue
        badgeColor: '#bcc7dc'
    }
];

const ResearchNodes = () => {
    return (
        <section style={{ padding: '96px 0', background: 'var(--section-alt-bg)' }}>
            <div className="container-max px-desktop">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '64px' }}>
                    <div>
                        <span className="text-vibrant-orange font-label-mono text-xs uppercase tracking-widest" style={{
                            color: 'var(--vibrant-orange)',
                            fontSize: '12px',
                            letterSpacing: '0.1em'
                        }}>— INSIGHTS & PUBLICATIONS</span>
                        <h2 className="text-headline-lg mt-4" style={{ color: 'var(--text-primary)', fontSize: '40px', fontWeight: 700 }}>Active Research Nodes</h2>
                    </div>
                    <a href="#" className="font-label-mono hover:text-vibrant-orange transition-colors" style={{
                        color: 'var(--text-secondary)',
                        fontSize: '14px',
                        textDecoration: 'none'
                    }}>
                        VIEW ALL PUBLICATIONS →
                    </a>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                }}>
                    {nodes.map((node, i) => (
                        <div key={i} style={{
                            background: 'var(--surface-container-low)',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            border: '1px solid var(--card-border)',
                            transition: 'border-color 0.2s'
                        }}>
                            <div style={{
                                height: '220px',
                                background: node.color,
                                margin: '12px',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                position: 'relative'
                            }}>
                                <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.1 }}></div>
                            </div>
                            <div style={{ padding: '24px', paddingTop: '12px' }}>
                                <span style={{
                                    display: 'inline-block',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    color: node.badgeColor,
                                    fontWeight: 700,
                                    fontSize: '10px',
                                    textTransform: 'uppercase',
                                    marginBottom: '16px',
                                    border: `1px solid ${node.badgeColor}44`
                                }}>
                                    {node.type}
                                </span>
                                <h4 className="text-headline-md mb-3" style={{
                                    color: 'var(--text-primary)',
                                    fontSize: '24px',
                                    fontWeight: 700,
                                    marginBottom: '12px',
                                    lineHeight: 1.2
                                }}>{node.title}</h4>
                                <p style={{
                                    color: 'var(--text-muted)',
                                    fontSize: '16px',
                                    marginBottom: '24px',
                                    lineHeight: 1.5
                                }}>
                                    {node.description}
                                </p>
                                <a href="#" style={{
                                    color: 'var(--vibrant-orange)',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    textDecoration: 'none',
                                    textTransform: 'uppercase'
                                }}>
                                    READ POST <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResearchNodes;
