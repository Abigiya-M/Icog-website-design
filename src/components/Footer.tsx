import Link from 'next/link';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--surface-container-lowest)',
            borderTop: '1px solid rgba(85, 68, 52, 0.15)',
            paddingTop: '80px',
            paddingBottom: '40px'
        }}>
            <div className="container-max px-desktop">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, 1fr)',
                    gap: '24px',
                    marginBottom: '80px'
                }}>
                    {/* Brand & Contact */}
                    <div style={{ gridColumn: 'span 4' }}>
                        <div style={{ marginBottom: '32px' }}>
                            <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--on-surface)' }}>iCog Labs</span>
                            <p style={{ color: 'var(--on-surface-variant)', marginTop: '16px', maxWidth: '320px', fontSize: '16px' }}>
                                Building beneficial AGI for humanity since 2013. Addis Ababa, Ethiopia.
                            </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--on-surface-variant)' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--vibrant-orange)' }}>call</span>
                                <span className="text-label-mono">+251-118-275-384</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--on-surface-variant)' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--vibrant-orange)' }}>mail</span>
                                <span className="text-label-mono">info@icog-labs.com</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                            {/* Social links simulation */}
                            {[1, 2, 3].map(i => (
                                <a key={i} href="#" style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    border: '1px solid rgba(163, 141, 122, 0.3)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--on-surface-variant)'
                                }}>
                                    {i === 1 ? 'in' : i === 2 ? 'X' : 'git'}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Nav groups */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <h5 className="text-label-mono" style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '24px', fontSize: '12px' }}>Services</h5>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {['Computer Vision', 'Language Technology', 'Bioinformatics', 'Robotics Platforms'].map(item => (
                                <li key={item}><Link href="#" style={{ color: 'var(--on-surface-variant)' }}>{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <h5 className="text-label-mono" style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '24px', fontSize: '12px' }}>Company</h5>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {['About Us', 'Research Nodes', 'Whitepapers', 'Contact'].map(item => (
                                <li key={item}><Link href="#" style={{ color: 'var(--on-surface-variant)' }}>{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div style={{ gridColumn: 'span 4' }}>
                        <h5 className="text-label-mono" style={{ color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '24px', fontSize: '12px' }}>Newsletter</h5>
                        <p style={{ color: 'var(--on-surface-variant)', fontSize: '14px', marginBottom: '24px' }}>
                            Stay updated with our latest breakthroughs in AGI research.
                        </p>
                        <form style={{ position: 'relative' }}>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                style={{
                                    width: '100%',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '2px solid rgba(163, 141, 122, 0.3)',
                                    padding: '12px 0',
                                    color: 'var(--text-primary)',
                                    fontFamily: 'var(--font-mono)'
                                }}
                            />
                            <button style={{
                                position: 'absolute',
                                right: 0,
                                bottom: '12px',
                                color: 'var(--vibrant-orange)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer'
                            }}>
                                <span className="material-symbols-outlined">arrow_forward</span>
                            </button>
                        </form>
                    </div>
                </div>

                <div style={{
                    paddingTop: '32px',
                    borderTop: '1px solid rgba(85, 68, 52, 0.15)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <p className="text-label-mono" style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>
                        © {new Date().getFullYear()} iCog Labs AGI Research. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '32px' }}>
                        <Link href="#" style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>Privacy Policy</Link>
                        <Link href="#" style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
