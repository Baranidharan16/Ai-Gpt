import React from 'react';
import {
    TrendingUp,
    Users,
    Zap,
    Clock,
    MoreVertical,
    BarChart3,
    ShieldCheck,
    Globe,
    Cpu,
    Target,
    Layers,
    Share2,
    MessageCircle
} from 'lucide-react';
import { useChatStore } from '../../store/useChatStore';

const DashboardHome = () => {
    const { addMessage, setIsOpen } = useChatStore();

    const stats = [
        { label: 'Total Creatives', value: '1,284', icon: Zap, color: '#3b82f6', change: '+12.5%' },
        { label: 'Total Audience Reach', value: '7.8M', icon: Globe, color: '#10b981', change: '+18.2%' },
        { label: 'Avg Perf Score', value: '92%', icon: BarChart3, color: '#f59e0b', change: '+2.1%' },
        { label: 'Brand Consistency', value: '98%', icon: ShieldCheck, color: '#8b5cf6', change: 'Excellent' },
    ];

    const platformScaling = [
        { platform: 'Instagram', reach: '2.4M', color: '#e1306c', bestFor: 'Visual Storytelling' },
        { platform: 'Facebook', reach: '3.1M', color: '#1877f2', bestFor: 'Broad Targeting' },
        { platform: 'LinkedIn', reach: '850K', color: '#0a66c2', bestFor: 'Professional Credibility' },
        { platform: 'TV / OTT', reach: '1.2M', color: '#ff0000', bestFor: 'Mass Awareness' },
    ];

    const handleChatAdvice = (topic: string) => {
        setIsOpen(true);
        // Clear previous context if needed or just add the new prompt
        addMessage({
            role: 'user',
            content: `I'm interested in ${topic}. What are some AI-driven strategies or creative ideas you can suggest?`
        });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>Strategic AI Dashboard</h1>
                    <p style={{ color: 'var(--secondary)', fontSize: '0.9rem' }}>Comprehensive creative intelligence and performance scaling metrics.</p>
                </div>
                <button
                    className="button button-primary"
                    onClick={(e) => {
                        e.preventDefault();
                        handleChatAdvice('starting a new campaign');
                    }}
                >
                    Generate New Creative
                </button>
            </div>

            {/* Core Pillars Section */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                {/* AI Creative Intelligence */}
                <div
                    className="card"
                    style={{
                        position: 'relative',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        border: '1px solid transparent'
                    }}
                    onClick={() => handleChatAdvice('AI Creative Intelligence')}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = 'transparent';
                    }}
                >
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                            <Cpu size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>AI Creative Intelligence</h2>
                            <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
                                Our AI understands your brand voice and generates creatives that actually convert.
                            </p>
                        </div>
                    </div>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                        Leverage advanced neural models to brainstorm high-impact headlines and visual styles.
                        The AdGen AI Agent is ready to provide strategic advice for your next campaign.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>
                        <MessageCircle size={16} /> Get AI Advice & Ideas
                    </div>
                </div>

                {/* Multi-Platform Scaling */}
                <div
                    className="card"
                    style={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid transparent'
                    }}
                    onClick={() => handleChatAdvice('Multi-Platform Scaling')}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = 'transparent';
                    }}
                >
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                            <Share2 size={24} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Multi-Platform Scaling</h2>
                            <p style={{ fontSize: '0.85rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
                                Automatically adapt your creative for Instagram, Facebook, LinkedIn, TV, and more.
                            </p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1 }}>
                        {platformScaling.map((p) => (
                            <div key={p.platform} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem', borderRadius: '8px', background: '#f8fafc' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ width: '4px', height: '16px', borderRadius: '2px', background: p.color }} />
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.platform}</span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.reach}</div>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--secondary)' }}>{p.bestFor}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>
                        <Target size={16} /> Optimize Platform Mix
                    </div>
                </div>
            </div>

            {/* Performance & Consistency Visualization */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Performance Scoring (Comparative Audience Data) */}
                <div
                    className="card"
                    style={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid transparent'
                    }}
                    onClick={() => handleChatAdvice('Performance Scoring & Predictive Analytics')}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = 'transparent';
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                        <div>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Performance Scoring</h2>
                            <p style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>Real-time predictions and comparative audience analytics.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--secondary)' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }} /> Emotional Ad
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--secondary)' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} /> Urgency Ad
                            </span>
                        </div>
                    </div>

                    {/* Comparative Bars */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                            <div key={day} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ width: '35px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--secondary)' }}>{day}</span>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    <div style={{ position: 'relative', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: `${Math.random() * 40 + 50}%`, height: '100%', background: 'var(--accent)', borderRadius: '4px' }} />
                                    </div>
                                    <div style={{ position: 'relative', height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: `${Math.random() * 40 + 40}%`, height: '100%', background: '#10b981', borderRadius: '4px' }} />
                                    </div>
                                </div>
                                <span style={{ width: '60px', textAlign: 'right', fontSize: '0.75rem', fontWeight: 700 }}>+{(Math.random() * 5).toFixed(1)}%</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#f59e0b', fontWeight: 600 }}>
                        <Zap size={16} /> Run Performance Prediction
                    </div>
                </div>

                {/* Brand Consistency & Ideology */}
                <div
                    className="card"
                    style={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid transparent'
                    }}
                    onClick={() => handleChatAdvice('Brand Ideology & Consistency')}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-5px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.1)';
                        e.currentTarget.style.borderColor = 'var(--accent)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.borderColor = 'transparent';
                    }}
                >
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Brand Consistency</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>Market Impression & Ideology Alignment</p>
                    </div>
                    <div style={{ position: 'relative', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            border: '10px solid #f1f5f9',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            zIndex: 2
                        }}>
                            <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>98%</span>
                            <span style={{ fontSize: '0.6rem', color: 'var(--secondary)', fontWeight: 600 }}>IDEOLOGY</span>
                        </div>
                        <svg style={{ position: 'absolute', top: '50%', left: '50%', width: '120px', height: '120px', transform: 'translate(-50%, -50%) rotate(-90deg)', zIndex: 1 }}>
                            <circle
                                cx="60" cy="60" r="55"
                                fill="none"
                                stroke="var(--accent)"
                                strokeWidth="10"
                                strokeDasharray="345"
                                strokeDashoffset="7"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                    <div style={{ marginTop: '1.5rem', flex: 1 }}>
                        <h4 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem' }}>Brand Ideology</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--secondary)', lineHeight: '1.5' }}>
                            A consistent brand ideology creates stronger market impressions. Your ads maintain
                            color, font and tone uniformity across 98% of variants.
                        </p>
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#8b5cf6', fontWeight: 600 }}>
                        <ShieldCheck size={16} /> Audit Brand Consistency
                    </div>
                </div>
            </div>

            {/* Recent Campaigns Table */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Campaign Performance Detail</h2>
                    <button className="button button-outline" style={{ fontSize: '0.8rem' }}>View All Trends</button>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '1rem 0', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 500 }}>PROJECT NAME</th>
                            <th style={{ padding: '1rem 0', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 500 }}>IDEOLOGY MATCH</th>
                            <th style={{ padding: '1rem 0', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 500 }}>EST. REACH</th>
                            <th style={{ padding: '1rem 0', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 500 }}>PERF SCORE</th>
                            <th style={{ padding: '1rem 0', textAlign: 'right' }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: 1, name: 'Summer Launch 2026', match: '95%', reach: '450K', score: 94 },
                            { id: 2, name: 'B2B SaaS Campaign', match: '98%', reach: '120K', score: 88 },
                            { id: 3, name: 'Product Demo Video Ad', match: '92%', reach: '2.3M', score: 91 },
                            { id: 4, name: 'Flash Sale Promo', match: '99%', reach: '890K', score: 85 },
                        ].map((project) => (
                            <tr key={project.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1.25rem 0', fontWeight: 500 }}>{project.name}</td>
                                <td style={{ padding: '1.25rem 0' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        background: 'rgba(139, 92, 246, 0.1)',
                                        color: '#8b5cf6',
                                        fontSize: '0.75rem',
                                        fontWeight: 600
                                    }}>
                                        {project.match}
                                    </span>
                                </td>
                                <td style={{ padding: '1.25rem 0', color: 'var(--secondary)', fontSize: '0.9rem' }}>{project.reach}</td>
                                <td style={{ padding: '1.25rem 0' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ flex: 1, height: '6px', background: '#e2e8f0', borderRadius: '3px', width: '60px' }}>
                                            <div style={{ width: `${project.score}%`, height: '100%', background: '#10b981', borderRadius: '3px' }} />
                                        </div>
                                        <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{project.score}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1.25rem 0', textAlign: 'right' }}>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--secondary)' }}>
                                        <MoreVertical size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardHome;
