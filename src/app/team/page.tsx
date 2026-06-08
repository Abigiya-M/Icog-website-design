"use client";

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TeamPage() {
    return (
        <main style={{ background: 'var(--background)', color: 'var(--on-surface)' }}>
            <Navbar />

            <div style={{ paddingTop: '80px' }}>
                {/* Hero Section */}
                <section
                    className="grid-bg"
                    style={{
                        minHeight: '600px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        borderBottom: '1px solid rgba(85, 68, 52, 0.15)',
                        padding: '96px var(--margin-desktop)'
                    }}
                >
                    <div className="container-max">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 'var(--gutter)', alignItems: 'center' }}>
                            <div style={{ gridColumn: 'span 12' }} className="md:col-span-8">
                                <span className="text-label-mono" style={{ color: 'var(--primary)', marginBottom: '16px', display: 'block' }}>Collaborative Intelligence</span>
                                <h1 className="text-display-lg" style={{ marginBottom: '24px', lineHeight: '1.1' }}>The Team Behind <span style={{ color: 'var(--primary-container)' }}>iCog</span></h1>
                                <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', maxWidth: '640px' }}>
                                    We are a collective of visionary software professionals, mathematicians, and AI researchers dedicated to the pursuit of Artificial General Intelligence and its ethical deployment across Africa and the world.
                                </p>
                            </div>
                            <div style={{ display: 'none', gridColumn: 'span 4', gap: '16px' }} className="md:grid md:grid-cols-2">
                                <div className="glass-card" style={{ height: '160px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', borderColor: 'rgba(255, 192, 130, 0.2)' }}>
                                    <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '36px' }}>50+</span>
                                    <span className="text-label-mono" style={{ marginLeft: '8px' }}>Engineers</span>
                                </div>
                                <div className="glass-card" style={{ height: '160px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', marginTop: '32px' }}>
                                    <span style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '36px' }}>10+</span>
                                    <span className="text-label-mono">Years</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Leadership Section */}
                <section style={{ padding: '96px var(--margin-desktop)' }}>
                    <div className="container-max">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '64px' }}>
                            <div style={{ height: '1px', background: 'rgba(85, 68, 52, 0.3)', flexGrow: 1 }}></div>
                            <h2 className="text-headline-lg">Leadership</h2>
                            <div style={{ height: '1px', background: 'rgba(85, 68, 52, 0.3)', flexGrow: 1 }}></div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: 'var(--gutter)' }} className="sm:grid-cols-2 lg:grid-cols-4">
                            {/* Leader 1 */}
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ marginBottom: '24px', position: 'relative' }}>
                                    <div style={{
                                        aspectRatio: '1/1',
                                        borderRadius: '50%',
                                        border: '4px solid var(--primary-container)',
                                        padding: '4px',
                                        overflow: 'hidden',
                                        background: 'rgba(255, 192, 130, 0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {/* Null image space as requested */}
                                        <div style={{ color: 'var(--primary)', opacity: 0.2 }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '64px' }}>person</span>
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-headline-md" style={{ marginBottom: '4px' }}>Getnet Aseffa</h3>
                                <p className="text-label-mono" style={{ color: 'var(--primary)' }}>CEO & Founder of Icog Lbs</p>
                            </div>

                            {/* Leader 2 */}
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ marginBottom: '24px', position: 'relative' }}>
                                    <div style={{
                                        aspectRatio: '1/1',
                                        borderRadius: '50%',
                                        border: '4px solid var(--primary-container)',
                                        padding: '4px',
                                        overflow: 'hidden',
                                        background: 'rgba(255, 192, 130, 0.05)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {/* Null image space as requested */}
                                        <div style={{ color: 'var(--primary)', opacity: 0.2 }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '64px' }}>person</span>
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-headline-md" style={{ marginBottom: '4px' }}>Ben Goertzel</h3>
                                <p className="text-label-mono" style={{ color: 'var(--primary)' }}>CEO & Founder of Singularity Net</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contributors Section */}
                <section style={{ background: 'var(--light-bg)', color: 'var(--surface)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
                    <div className="container-max px-desktop" style={{ position: 'relative', zIndex: 10 }}>
                        <div style={{ marginBottom: '64px' }}>
                            <h2 className="text-headline-lg" style={{ color: 'var(--surface)', marginBottom: '16px' }}>Our Contributors</h2>
                            <div style={{ height: '4px', width: '96px', background: 'var(--vibrant-orange)' }}></div>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(1, 1fr)',
                            gap: '40px'
                        }} className="md:grid-cols-3">
                            {[...Array(6)].map((_, idx) => (
                                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div style={{ aspectRatio: '16/9', overflow: 'hidden', borderRadius: '8px', background: 'rgba(19, 19, 19, 0.1)' }}>
                                        <div style={{ width: '100%', height: '100%', background: 'rgba(19, 19, 19, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '40px', opacity: 0.1, color: 'var(--surface)' }}>person</span>
                                        </div>
                                    </div>
                                    <div>
                                        {/* No name as requested */}
                                        <p className="text-body-md" style={{ color: 'rgba(19, 19, 19, 0.7)', lineHeight: '1.6' }}>
                                            Expert contributor in AI research and software engineering. Pushing the boundaries of AGI development and decentralized systems.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {/* Half-tone pattern overlay */}
                    <div className="halftone" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}></div>
                </section>

                {/* Apprenticeship Program */}
                <section style={{ display: 'flex', minHeight: '500px', borderTop: '1px solid rgba(85, 68, 52, 0.15)', borderBottom: '1px solid rgba(85, 68, 52, 0.15)' }} className="flex-col md:flex-row">
                    <div style={{ flex: 1, background: 'var(--primary-container)', position: 'relative', overflow: 'hidden', padding: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div className="halftone" style={{ position: 'absolute', inset: 0, opacity: 0.3 }}></div>
                        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--on-primary-container)' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '80px', marginBottom: '24px' }}>school</span>
                            <h2 className="text-headline-lg" style={{ fontWeight: '800', textTransform: 'uppercase', letterSpacing: '-0.05em' }}>Growth</h2>
                        </div>
                    </div>
                    <div style={{ flex: 1, background: 'white', color: 'var(--surface)', padding: '48px' }} className="md:p-96">
                        <h2 className="text-headline-lg" style={{ marginBottom: '24px' }}>Apprenticeship Program</h2>
                        <p className="text-body-lg" style={{ marginBottom: '32px', color: 'rgba(19, 19, 19, 0.8)' }}>
                            Nurturing the next generation of AI pioneers. Our 6-month intensive apprenticeship program offers hands-on experience with production-level AGI research, mentoring from global experts, and a pathway to full-time roles.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                            {[
                                "Mentorship from Senior Researchers",
                                "Access to HPC Infrastructure",
                                "Real-world Project Ownership"
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--primary-container)' }}>check_circle</span>
                                    <span className="text-label-mono">{item}</span>
                                </div>
                            ))}
                        </div>
                        <button className="btn-vibrant" style={{ background: 'var(--surface)', color: 'white', padding: '16px 40px' }}>
                            Learn More & Apply
                        </button>
                    </div>
                </section>

                {/* Open Roles Section */}
                <section className="dot-grid" style={{ padding: '96px var(--margin-desktop)' }}>
                    <div className="container-max">
                        <div style={{ marginBottom: '64px', display: 'flex', flexDirection: 'column', gap: '24px' }} className="md:flex-row md:justify-between md:items-end">
                            <div>
                                <span className="text-label-mono" style={{ color: 'var(--primary)', marginBottom: '8px', display: 'block' }}>Career Opportunities</span>
                                <h2 className="text-headline-lg">Join iCog Labs</h2>
                            </div>
                            <div>
                                <p className="text-label-mono" style={{ color: 'var(--on-surface-variant)' }}>Filter: All Roles</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '24px' }}>
                            {[
                                { title: "Junior Social Media Officer", code: "JR-SOC-24", loc: "Addis Ababa", time: "Full-time", date: "Oct 12, 2023" },
                                { title: "Computer Programmer", code: "SR-ENG-AI", loc: "Remote / Hybrid", time: "Full-time", date: "Oct 10, 2023" }
                            ].map((role, i) => (
                                <div key={i} className="glass-card md:flex-row" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }} className="md:mb-0">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <h3 className="text-headline-md">{role.title}</h3>
                                            <span style={{ padding: '4px 12px', background: 'rgba(85, 68, 52, 0.2)', borderRadius: 'var(--radius-full)', fontSize: '12px', border: '1px solid rgba(85, 68, 52, 0.3)' }}>{role.code}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '16px', color: 'var(--on-surface-variant)', fontSize: '14px', fontFamily: 'var(--font-mono)' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>location_on</span> {role.loc}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span> {role.time}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>calendar_today</span> {role.date}</span>
                                        </div>
                                    </div>
                                    <button className="btn-vibrant" style={{ padding: '12px 32px' }}>Apply Now</button>
                                </div>
                            ))}
                        </div>

                        {/* Application Instructions */}
                        <div style={{ marginTop: '64px', padding: '32px', border: '1px solid rgba(85, 68, 52, 0.15)', borderRadius: '12px', background: 'var(--surface-container-low)' }}>
                            <h4 className="text-label-mono" style={{ color: 'var(--primary)', marginBottom: '16px' }}>Application Instructions</h4>
                            <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginBottom: '24px' }}>
                                To apply for any of the positions above, please send your CV and a detailed cover letter to <span style={{ color: 'var(--primary)', textDecoration: 'underline' }}>careers@icog-labs.com</span>. Please include the job code in the subject line. We value portfolio links for engineering roles and writing samples for communication roles.
                            </p>
                            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(85, 68, 52, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>description</span>
                                    </div>
                                    <span className="text-label-mono">PDF Format CV</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(85, 68, 52, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>code</span>
                                    </div>
                                    <span className="text-label-mono">GitHub / Portfolio</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Culture CTA */}
                <section style={{ background: 'var(--surface-container-lowest)', padding: '128px 0', borderTop: '1px solid rgba(85, 68, 52, 0.15)' }}>
                    <div className="container-max px-desktop" style={{ textAlign: 'center' }}>
                        <h2 className="text-display-lg" style={{ marginBottom: '32px' }}>Build the future of <br /><span style={{ color: 'var(--primary-container)' }}>AI in Africa</span></h2>
                        <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', maxWidth: '640px', margin: '0 auto 48px' }}>
                            Join a mission that matters. We&apos;re looking for curious minds, technical experts, and bold dreamers to push the boundaries of what&apos;s possible.
                        </p>
                        <button className="btn-vibrant" style={{ padding: '20px 48px', fontSize: '18px' }}>View All Positions</button>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
