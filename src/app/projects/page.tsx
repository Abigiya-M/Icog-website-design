"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ProjectsPage() {
    return (
        <main style={{ background: 'var(--background)', color: 'var(--on-surface)' }}>
            <Navbar />

            {/* Hero Section */}
            <section
                className="grid-bg"
                style={{
                    padding: '96px var(--margin-desktop) 128px',
                    borderBottom: '1px solid rgba(85, 68, 52, 0.15)',
                    position: 'relative',
                    overflow: 'hidden',
                    paddingTop: '120px'
                }}
            >
                <div className="container-max" style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ maxWidth: '768px' }}>
                        <h1 className="text-display-lg" style={{ marginBottom: '24px', color: 'var(--on-surface)' }}>Projects</h1>
                        <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)' }}>
                            Our portfolio spans sophisticated commercial AI solutions and pioneering R&D ventures.
                            Leveraging the power of <span style={{ color: 'var(--primary)' }}>OpenCog</span>,
                            we build systems that don't just process data—they reason, learn, and innovate.
                        </p>
                    </div>
                </div>
                <div style={{
                    position: 'absolute',
                    right: '-80px',
                    top: '80px',
                    width: '384px',
                    height: '384px',
                    background: 'rgba(255, 192, 130, 0.1)',
                    borderRadius: '50%',
                    filter: 'blur(120px)',
                    zIndex: 1
                }}></div>
            </section>

            {/* Project Grid */}
            <section style={{ padding: '96px 0' }}>
                <div className="container-max px-desktop">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(12, 1fr)',
                        gap: 'var(--gutter)'
                    }}>
                        {/* Featured Card */}
                        <div
                            className="glass-card"
                            style={{
                                gridColumn: 'span 12',
                                padding: '48px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '48px',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: 'var(--radius-default)',
                                background: '#161616'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                        >
                            <div style={{ flex: 1 }}>
                                <div className="text-label-mono" style={{ color: 'var(--primary)', marginBottom: '16px' }}>IDX: 001 / FEATURED</div>
                                <h2 className="text-headline-lg" style={{ marginBottom: '24px', transition: 'color 0.3s' }}>Unified Cognitive Engine</h2>
                                <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px', maxWidth: '672px' }}>
                                    Developing a cross-domain AGI framework that integrates symbolic reasoning with neural pattern recognition.
                                    This core R&D initiative powers our entire ecosystem of specialized AI applications.
                                </p>
                                <button className="btn-vibrant" style={{ padding: '12px 32px' }}>Learn More</button>
                            </div>
                            <div style={{
                                width: '100%',
                                maxWidth: '400px',
                                aspectRatio: '1/1',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                border: '1px solid rgba(85, 68, 52, 0.2)',
                                alignSelf: 'center'
                            }}>
                                <img
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcssqOK226nEBZdHhVDf9CkPdJSjACgZLJYFqt8DDKda_4Jo8RjGSiKH4IXyqs_xALCzLcJyOUk060NjmVcvu2TgrocxQ4V1QNNnzgnHUmkdi1612lVMs2b1LqAOjn8azzxpADC2m5Yb6fYJwZDDcdfX2SOwXRlQBA7SspyWDDiwTh-d5_N91O2Ie-wVSSbZUhDqHtCTEkPa9xRh7ISpo2hvEgLBLQ--DeCrKDQUeIElFgyVJWP4jS9_wPaDShQoTIm2CBJFOzy6w4"
                                    alt="Cognitive Engine Concept"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </div>

                        {/* Other Cards */}
                        {[
                            { id: "002", title: "SingularityNET Collaboration", desc: "Building decentralized AI services and marketplace components to foster a global democratic AGI network." },
                            { id: "003", title: "Robotic Vision Lab", desc: "Real-time object detection and spatial reasoning for autonomous service robots in industrial environments." },
                            { id: "004", title: "NLP Semantic Parser", desc: "A proprietary natural language understanding tool that converts human speech into OpenCog AtomSpace logic." },
                            { id: "005", title: "Bio-Sim Research", desc: "Applying cognitive modeling to biological pathways to accelerate drug discovery and longevity research." }
                        ].map((project) => (
                            <div
                                key={project.id}
                                className="glass-card"
                                style={{
                                    gridColumn: 'span 4',
                                    padding: '32px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    height: '100%',
                                    minHeight: '320px',
                                    background: '#161616'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
                            >
                                <div className="text-label-mono" style={{ color: 'var(--primary)', marginBottom: '16px' }}>IDX: {project.id}</div>
                                <h3 className="text-headline-md" style={{ marginBottom: '16px', transition: 'color 0.3s' }}>{project.title}</h3>
                                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px', flexGrow: 1 }}>{project.desc}</p>
                                <button style={{
                                    border: '1px solid var(--outline)',
                                    padding: '8px 24px',
                                    borderRadius: 'var(--radius-full)',
                                    background: 'transparent',
                                    color: 'var(--on-surface)',
                                    alignSelf: 'flex-start',
                                    cursor: 'pointer'
                                }}>Learn More</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solve IT Section */}
            <section style={{ margin: '96px auto', maxWidth: 'var(--container-max)', padding: '0 var(--margin-desktop)' }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 'var(--radius-default)',
                    overflow: 'hidden',
                    border: '1px solid rgba(85, 68, 52, 0.15)'
                }} className="md:flex-row">
                    {/* Left Panel */}
                    <div style={{ flex: 1, background: 'var(--on-surface)', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <h2 className="text-headline-lg" style={{ color: 'var(--surface)', marginBottom: '24px' }}>Solve IT Innovation Competition</h2>
                        <p className="text-body-lg" style={{ color: 'rgba(19, 19, 19, 0.8)', marginBottom: '40px' }}>
                            The Solve IT competition is a nationwide tech entrepreneurship initiative in Ethiopia. We empower youth to use technology to solve community problems through intensive mentorship and seed funding.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                            <button className="btn-vibrant" style={{ padding: '16px 32px' }}>Visit Official Site</button>
                            <button style={{
                                border: '2px solid rgba(19, 19, 19, 0.2)',
                                padding: '16px 32px',
                                borderRadius: 'var(--radius-full)',
                                background: 'transparent',
                                color: 'var(--surface)',
                                fontWeight: 'bold'
                            }}>Previous Winners</button>
                        </div>
                    </div>
                    {/* Right Panel */}
                    <div style={{
                        flex: 1,
                        background: 'var(--vibrant-orange)',
                        backgroundImage: 'radial-gradient(rgba(244, 129, 31, 0.4) 2px, transparent 2px)',
                        backgroundSize: '10px 10px',
                        position: 'relative',
                        minHeight: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'relative',
                            zIndex: 10,
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '16px',
                            transform: 'rotate(12deg) scale(1.1)'
                        }}>
                            <div className="animate-bounce" style={{ width: '128px', height: '128px', background: 'var(--surface)', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', animationDelay: '0.1s' }}></div>
                            <div className="animate-bounce" style={{ width: '128px', height: '128px', background: 'white', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', animationDelay: '0.3s' }}></div>
                            <div className="animate-bounce" style={{ width: '128px', height: '128px', background: 'rgba(255, 220, 189, 1)', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', animationDelay: '0.5s' }}></div>
                            <div className="animate-bounce" style={{ width: '128px', height: '128px', background: 'var(--surface-container)', borderRadius: '1rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', animationDelay: '0.7s' }}></div>
                        </div>
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top right, rgba(244, 129, 31, 0.8), transparent)' }}></div>
                    </div>
                </div>
            </section>

            {/* YaNetu Section */}
            <section style={{ padding: '96px 0', background: 'var(--surface-container-low)', borderTop: '1px solid rgba(85, 68, 52, 0.15)', borderBottom: '1px solid rgba(85, 68, 52, 0.15)' }}>
                <div className="container-max px-desktop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '64px' }} className="md:flex-row">
                    <div style={{ flex: 1 }} className="order-2 md:order-1">
                        <span style={{
                            display: 'inline-block',
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-full)',
                            background: 'rgba(255, 192, 130, 0.1)',
                            color: 'var(--primary)',
                            fontSize: '12px',
                            fontFamily: 'var(--font-mono)',
                            marginBottom: '24px'
                        }}>IMPACT PROJECT</span>
                        <h2 className="text-headline-lg" style={{ marginBottom: '24px' }}>YaNetu Teaching Tablet</h2>
                        <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '32px' }}>
                            Designed specifically for African children, YaNetu is an AI-powered tablet that adapts to individual learning speeds, providing personalized education in local languages even in areas with limited internet access.
                        </p>
                        <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', color: 'var(--vibrant-orange)', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                            SUPPORT ON INDIEGOGO
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </a>
                    </div>
                    <div style={{ flex: 1 }} className="order-1 md:order-2">
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', inset: '-16px', background: 'rgba(255, 192, 130, 0.2)', filter: 'blur(32px)', borderRadius: '50%', opacity: 0.5 }}></div>
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_KjNNn67f_i-7XswsghCw50qL7P7rQq-iuhgnOv2I0t4bNeMSg8AcOmmsrpiv-Jq49R4pB_VT1k4K2JnWl3NErMRT45dv3imxqm5zfapoKzlml8eOPmMmqqI2a8iWx6HFXDsOkwHbEKZxHGkC71J2ShALs2NtJuvCZPCoZLWgpxyO5FnqgJuiyHNa_4cTnd10FGShYrjM0meC8ZJnmPG-T-2ybtA9x3HkgZqMOxi_s3vY9sNk2npGvHaC-gfNPuG9ygiwXl67JDrD"
                                alt="YaNetu Tablet"
                                style={{ width: '100%', borderRadius: 'var(--radius-default)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', filter: 'grayscale(100%)', transition: 'filter 0.7s' }}
                                onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%)'}
                                onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(100%)'}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Strip */}
            <section style={{ padding: '64px 0', background: 'var(--vibrant-orange)', position: 'relative', overflow: 'hidden' }}>
                <div className="container-max px-desktop" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', gap: '32px', position: 'relative', zIndex: 10 }} className="md:flex-row">
                    <h3 className="text-headline-md" style={{ color: 'white' }}>Have a project in mind? Get in touch.</h3>
                    <button className="btn-vibrant" style={{ background: 'var(--surface)', color: 'var(--on-surface)', padding: '16px 40px' }}>CONTACT US</button>
                </div>
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'radial-gradient(rgba(244, 129, 31, 0.4) 2px, transparent 2px)',
                    backgroundSize: '10px 10px',
                    opacity: 0.3
                }}></div>
            </section>

            <Footer />
        </main>
    );
}
