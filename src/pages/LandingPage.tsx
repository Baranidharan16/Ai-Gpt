import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BarChart3, Palette, Layout, ArrowRight } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';

const LandingPage = () => {
    const { setIsOpen, setIsFullView } = useChatStore();
    const features = [
        {
            title: 'AI Creative Intelligence',
            desc: 'Our AI understands your brand voice and generates creatives that actually convert.',
            icon: Sparkles,
        },
        {
            title: 'Performance Scoring',
            desc: 'Get real-time predictions on how your ad will perform before you spend a dime.',
            icon: BarChart3,
        },
        {
            title: 'Brand Consistency',
            desc: 'Keep your brand colors, fonts, and tone of voice consistent across all variations.',
            icon: Palette,
        },
        {
            title: 'Multi-Platform Scaling',
            desc: 'Automatically adapt your creative for Instagram, Facebook, LinkedIn, and more.',
            icon: Layout,
        }
    ];

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section style={{ padding: '8rem 2rem', textAlign: 'center', background: 'white' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div
                        onClick={() => {
                            setIsOpen(true);
                            setIsFullView(true);
                        }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            background: 'rgba(0, 212, 255, 0.1)',
                            color: 'var(--accent)',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            marginBottom: '2rem',
                            cursor: 'pointer',
                            border: '1px solid rgba(0, 212, 255, 0.2)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.background = 'rgba(0, 212, 255, 0.15)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
                        }}
                    >
                        <Sparkles size={16} />
                        <span>Next-Gen AI Ad Creation</span>
                    </div>
                    <h1 style={{ fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                        High-Performance Ads, <span style={{ color: 'var(--accent)' }}>Generated in Seconds.</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '3rem', lineHeight: 1.6 }}>
                        Stop wasting weeks on creative production. AdGen AI uses advanced marketing psychology
                        to generate dozens of high-conversion ad variations for your brand instantly.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Link to="/features" style={{ textDecoration: 'none' }}>
                            <button className="button button-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                Get Started for Free <ArrowRight size={20} />
                            </button>
                        </Link>
                        <Link to="/case-studies" style={{ textDecoration: 'none' }}>
                            <button className="button button-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                                View Case Studies
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ padding: '6rem 2rem', background: '#f8fafc' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Everything you need to scale</h2>
                        <p style={{ color: 'var(--secondary)', fontSize: '1.1rem' }}>Powerful tools designed for modern marketing teams.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                        {features.map((feature) => (
                            <div key={feature.title} className="card" style={{ padding: '2rem', border: 'none', boxShadow: 'none', background: 'transparent' }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--accent)',
                                    marginBottom: '1.5rem',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                }}>
                                    <feature.icon size={24} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--secondary)', lineHeight: 1.5 }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
