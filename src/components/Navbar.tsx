"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        if (typeof window !== 'undefined') {
            const isLight = document.documentElement.classList.contains('light');
            if ((isLight && theme !== 'light') || (!isLight && theme !== 'dark')) {
                setTheme(isLight ? 'light' : 'dark');
            }
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        if (newTheme === 'light') {
            document.documentElement.classList.add('light');
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
        }
    };

    const navLinks = [
        { name: 'Research', href: '/research' },
        { name: 'Projects', href: '/projects' },
        { name: 'Insights', href: '/insights' },
        { name: 'Team', href: '/team' },
    ];

    return (
        <header className={`navbar-fixed transition-colors duration-300 ${scrolled ? 'bg-background/95' : 'bg-background/80'}`} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 100,
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--navbar-border)',
            background: scrolled ? 'var(--background)' : 'var(--navbar-bg)'
        }}>
            <div className="container-max px-desktop py-4" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px var(--margin-desktop)',
                height: '80px'
            }}>
                {/* Left side: Logo */}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center group transition-colors">
                            <Image src="/logo.png" alt="iCog Labs Logo" width={100} height={40} style={{ objectFit: 'contain' }} priority />
                        </Link>
                    </div>
                </div>

                {/* Middle: Nav Links */}
                <nav style={{ display: 'flex', gap: '32px', alignItems: 'center', justifyContent: 'center' }}>
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-label-mono transition-all duration-300 ${isActive ? 'text-vibrant-orange' : 'text-on-surface-variant hover:text-vibrant-orange'}`}
                                style={{
                                    color: isActive ? 'var(--vibrant-orange)' : 'var(--on-surface-variant)',
                                    borderBottom: isActive ? '2px solid var(--vibrant-orange)' : 'none',
                                    paddingBottom: isActive ? '4px' : '0'
                                }}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right side: Actions */}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '24px' }}>
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: theme === 'dark' ? '#FFFFFF' : '#131313' }}
                    >
                        {theme === 'dark' ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5" />
                                <line x1="12" y1="1" x2="12" y2="3" />
                                <line x1="12" y1="21" x2="12" y2="23" />
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                <line x1="1" y1="12" x2="3" y2="12" />
                                <line x1="21" y1="12" x2="23" y2="12" />
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                            </svg>
                        )}
                    </button>
                    <button
                        style={{
                            background: '#E85D04',
                            color: '#FFFFFF',
                            border: 'none',
                            borderRadius: '9999px',
                            padding: '8px 16px',
                            cursor: 'pointer',
                            fontWeight: 500,
                            fontSize: '14px',
                            letterSpacing: '0.02em',
                            transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 0 20px rgba(232,93,4,0.3)')}
                        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
                    >
                        Partner With Us
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
