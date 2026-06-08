"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function ResearchPage() {
    return (
        <main style={{ background: 'var(--background)', color: 'var(--on-surface)' }}>
            <Navbar />

            {/* Hero Section */}
            <section
                className="grid-bg"
                style={{
                    minHeight: '716px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '0 var(--margin-desktop)',
                    position: 'relative',
                    overflow: 'hidden',
                    paddingTop: '80px'
                }}
            >
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '896px' }}>
                    <div className="text-label-mono" style={{
                        display: 'inline-block',
                        marginBottom: '24px',
                        padding: '4px 16px',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid rgba(255, 192, 130, 0.3)',
                        background: 'rgba(255, 192, 130, 0.05)',
                        color: 'var(--primary)'
                    }}>
                        AGI & ADVANCED SYSTEMS
                    </div>
                    <h1 className="text-display-lg" style={{ color: 'var(--text-primary)', marginBottom: '32px', lineHeight: '1.1' }}>
                        AI Research & <br />Development
                    </h1>
                    <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', maxWidth: '672px', margin: '0 auto 48px' }}>
                        At iCog Labs, we are pushing the boundaries of what's possible in the realm of artificial intelligence.
                        Our research is dedicated to the humble pursuit of creating machines that can think, learn, and reason as we do,
                        but with the scale and precision only digital systems can achieve.
                    </p>

                    {/* Visual Accents */}
                    <div style={{
                        position: 'absolute',
                        top: '-40px',
                        left: '-80px',
                        width: '128px',
                        height: '128px',
                        background: 'rgba(255, 192, 130, 0.1)',
                        border: '1px solid rgba(255, 192, 130, 0.2)',
                        backdropFilter: 'blur(4px)',
                        transform: 'rotate(-12deg)',
                        zIndex: -1
                    }} className="hidden md:block"></div>
                    <div style={{
                        position: 'absolute',
                        top: '160px',
                        right: '-160px',
                        width: '192px',
                        height: '48px',
                        background: 'var(--vibrant-orange)',
                        opacity: 0.2,
                        transform: 'rotate(45deg)',
                        zIndex: -1
                    }} className="hidden md:block"></div>
                </div>
            </section>

            {/* Core Specialties */}
            <section style={{ padding: '96px 0' }}>
                <div className="container-max px-desktop">
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: '64px',
                        gap: '24px'
                    }} className="md:flex-row">
                        <div style={{ width: '100%', textAlign: 'left' }}>
                            <h2 className="text-headline-lg" style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Core Research Specialties</h2>
                            <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', maxWidth: '576px' }}>
                                Our multidisciplinary approach integrates logical reasoning, deep learning, and bio-inspired architectures.
                            </p>
                        </div>
                        <div className="text-label-mono" style={{ color: 'var(--on-surface-variant)', whiteSpace: 'nowrap', opacity: 0.6 }}>EST. 2013 / ADDIS ABABA</div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '32px'
                    }}>
                        {[
                            { title: "Machine Learning", icon: "neurology", desc: "Pushing the boundaries of neural architectures and unsupervised learning paradigms." },
                            { title: "Linguistics", icon: "translate", desc: "Developing sophisticated NLP models tailored for complex African and global languages." },
                            { title: "Computer Vision", icon: "visibility", desc: "Advanced image recognition systems for healthcare, security, and industrial automation." },
                            { title: "Robotics", icon: "precision_manufacturing", desc: "Embodied AI focusing on autonomous navigation and dexterous physical manipulation." },
                            { title: "Cognitive Architectures", icon: "hub", desc: "Modeling human-like reasoning through structured knowledge representation and logic." },
                            { title: "AGI", icon: "psychology_alt", desc: "The ultimate frontier: creating systems with broad, human-level general intelligence." }
                        ].map((specialty) => (
                            <div key={specialty.title} className="glass-card" style={{ padding: '32px', transition: 'all 0.5s ease', border: '1px solid var(--card-border)' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    marginBottom: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'var(--surface-container)',
                                    borderRadius: '8px',
                                    color: 'var(--primary)',
                                    transition: 'background 0.3s, color 0.3s'
                                }}>
                                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{specialty.icon}</span>
                                </div>
                                <h3 className="text-headline-md" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>{specialty.title}</h3>
                                <p className="text-on-surface-variant" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{specialty.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Statement Band */}
            <section style={{
                width: '100%',
                background: 'var(--vibrant-orange)',
                padding: '96px 0',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.1,
                    backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)',
                    backgroundSize: '8px 8px'
                }}></div>
                <div className="container-max px-desktop" style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ maxWidth: '896px' }}>
                        <span className="text-label-mono" style={{ color: 'rgba(0, 0, 0, 0.6)', display: 'block', marginBottom: '24px', letterSpacing: '0.2em' }}>OUR MISSION</span>
                        <blockquote className="text-accent-serif" style={{ fontSize: '40px', lineHeight: '1.2', color: 'rgba(0,0,0,0.85)', marginBottom: '32px' }}>
                            "We are committed to advancing science for all humanity, leveraging the intellectual power of the Global South to leapfrog technological barriers and define the future of AGI."
                        </blockquote>
                        <p className="text-label-mono" style={{ color: 'black', fontWeight: 'bold' }}>iCog Labs Leadership Council</p>
                    </div>
                </div>
            </section>

            {/* Ongoing Projects */}
            <section style={{ padding: '128px 0' }}>
                <div className="container-max px-desktop">
                    <div style={{ marginBottom: '64px' }}>
                        <h2 className="text-headline-lg" style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Ongoing Global Collaborations</h2>
                        <div style={{ height: '4px', width: '96px', background: 'var(--primary)' }}></div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { id: "001", title: "Decentralized AI Networks", desc: "Collaborating with SingularityNET on blockchain-based AI service orchestration and open-source intelligence." },
                            { id: "002", title: "Biological Knowledge Graphs", desc: "Integrating deep genomic data with symbolic reasoning to accelerate longevity research and drug discovery." },
                            { id: "003", title: "Cross-Modal Emotive Robotics", desc: "Building socially intelligent interfaces that interpret non-verbal cues for human-robot interaction." }
                        ].map((project) => (
                            <div key={project.id} className="group" style={{
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                borderBottom: '1px solid var(--navbar-border)',
                                padding: '48px 24px',
                                transition: 'background 0.3s ease'
                            }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
                                    <div className="text-label-mono" style={{ color: 'var(--on-surface-variant)', opacity: 0.5, marginRight: '48px', marginBottom: '16px' }}>{project.id}</div>
                                    <div style={{ flex: 1 }}>
                                        <h4 className="text-headline-md" style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>{project.title}</h4>
                                        <p className="text-on-surface-variant" style={{ maxWidth: '672px' }}>{project.desc}</p>
                                    </div>
                                    <div style={{ marginTop: '24px' }}>
                                        <button className="text-label-mono" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            color: 'var(--primary)',
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer'
                                        }}>
                                            <span>VIEW PROJECT</span>
                                            <span className="material-symbols-outlined">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners Logo Strip */}
            <section style={{ padding: '96px 0', borderTop: '1px solid var(--navbar-border)', borderBottom: '1px solid var(--navbar-border)', background: 'var(--surface-container-lowest)' }}>
                <div className="container-max px-desktop" style={{ overflow: 'hidden' }}>
                    <p className="text-label-mono" style={{ textAlign: 'center', color: 'var(--on-surface-variant)', opacity: 0.5, marginBottom: '48px', letterSpacing: '0.2em' }}>GLOBAL ECOSYSTEM PARTNERS</p>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '48px',
                        opacity: 0.6
                    }}>
                        {['SingularityNET', 'Novamente', 'Biomind', 'OpenCog', 'TrueAGI'].map(partner => (
                            <span key={partner} className="text-headline-md" style={{ fontWeight: 'bold', letterSpacing: '-0.05em', color: 'var(--on-surface)' }}>{partner}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section style={{ padding: '128px 0' }}>
                <div className="container-max px-desktop" style={{ textAlign: 'center' }}>
                    <div className="glass-card" style={{ padding: '80px 32px', maxWidth: '896px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, padding: '32px' }}>
                            <span className="material-symbols-outlined" style={{ color: 'rgba(255, 192, 130, 0.2)', fontSize: '96px', transform: 'rotate(12deg)' }}>rocket_launch</span>
                        </div>
                        <h2 className="text-display-lg" style={{ fontSize: '40px', color: 'var(--text-primary)', marginBottom: '24px' }}>Pioneer the Future</h2>
                        <p className="text-on-surface-variant text-body-lg" style={{ marginBottom: '40px', maxWidth: '576px', margin: '0 auto 40px' }}>
                            We are always looking for visionary researchers, engineers, and partners to join our laboratory in Addis Ababa.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }} className="sm:flex-row">
                            <button className="btn-vibrant" style={{ padding: '16px 40px', boxShadow: '0 0 20px rgba(244, 129, 31, 0.3)' }}>
                                Work With Us
                            </button>
                            <button className="text-label-mono" style={{
                                border: '1px solid var(--outline)',
                                padding: '16px 40px',
                                borderRadius: 'var(--radius-full)',
                                background: 'transparent',
                                color: 'var(--on-surface)',
                                cursor: 'pointer'
                            }}>
                                View Careers
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
