import React from 'react';
import { TrendingUp, Users, ExternalLink, BarChart, ArrowUpRight } from 'lucide-react';

const CaseStudiesPage = () => {
    const studies = [
        {
            title: 'DTC Fashion Brand Scale-up',
            platform: 'Instagram & Facebook',
            reach: '2.4M people',
            conversion: '+45% ROAS',
            desc: 'Using our 90\'s Aesthetic templates, this brand saw a massive surge in engagement among Gen Z audiences.',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=60',
            metrics: [84, 92, 78] // Reach, CTR, ROAS
        },
        {
            title: 'Gourmet Food Delivery App',
            platform: 'TV & Social Media',
            reach: '4.8M people',
            conversion: '+30% Order Volume',
            desc: 'Implemented "Warm & Appetizing" color recommendations for their nationwide TV ad campaign.',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=60',
            metrics: [95, 88, 91]
        },
        {
            title: 'B2B Tech Solutions',
            platform: 'LinkedIn',
            reach: '500K Professionals',
            conversion: '+60% Lead Quality',
            desc: 'Used AI Style Suggestions to create authority-based variants that resonated with C-suite executives.',
            image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=60',
            metrics: [72, 85, 94]
        }
    ];

    return (
        <div style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>Proven Results</h1>
                <p style={{ color: 'var(--secondary)', fontSize: '1.25rem' }}>See how top brands use AdGen AI to dominate their markets.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                {studies.map((study, idx) => (
                    <div key={study.title} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', padding: '0', overflow: 'hidden', border: 'none', background: 'transparent' }}>
                        <div style={{ order: idx % 2 === 0 ? 0 : 1 }}>
                            <img
                                src={study.image}
                                alt={study.title}
                                style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '24px' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <span style={{ padding: '4px 12px', background: '#f1f5f9', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)' }}>
                                    {study.platform}
                                </span>
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>{study.title}</h2>
                            <p style={{ color: 'var(--secondary)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>{study.desc}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                                        <Users size={18} />
                                        <span style={{ fontSize: '0.85rem' }}>Total Reach</span>
                                    </div>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>{study.reach}</p>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                                        <TrendingUp size={18} />
                                        <span style={{ fontSize: '0.85rem' }}>Conversion</span>
                                    </div>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#10b981' }}>{study.conversion}</p>
                                </div>
                            </div>

                            <button className="button button-outline" style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                View Full Analysis <ArrowUpRight size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CaseStudiesPage;
