import React, { useState } from 'react';
import { Instagram, Facebook, Linkedin, Download, MessageSquare, Send } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { clsx } from 'clsx';

const PlatformPreview = () => {
    const [platform, setPlatform] = useState<'IG' | 'FB' | 'LI'>('IG');
    const { aiResult, featuresSelections } = useBuilderStore();

    if (!aiResult) return null;

    const platforms = [
        { id: 'IG', name: 'Instagram', icon: Instagram },
        { id: 'FB', name: 'Facebook', icon: Facebook },
        { id: 'LI', name: 'LinkedIn', icon: Linkedin },
    ] as const;

    const handleDownload = () => {
        const content = `
      --- AdGen AI Export ---
      Platform: ${platform}
      Headline: ${aiResult.headline}
      Body: ${aiResult.body}
      CTA: ${aiResult.cta}
      Target Advice: ${aiResult.advice}
      Visual Prompt: ${aiResult.visualPrompt}
    `;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `AdGen_${platform}_Creative.txt`;
        link.click();
    };

    return (
        <div className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Platform Preview Mockups</h3>
                <div style={{ display: 'flex', gap: '0.5rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '12px' }}>
                    {platforms.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => setPlatform(p.id)}
                            className={clsx('button', platform === p.id ? 'button-primary' : 'button-ghost')}
                            style={{ padding: '0.5rem 1rem', borderRadius: '10px' }}
                        >
                            <p.icon size={18} style={{ marginRight: '0.5rem' }} />
                            {p.name}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', background: '#cbd5e1', padding: '3rem', borderRadius: '16px' }}>
                {/* Mockup Container */}
                <div style={{
                    width: platform === 'IG' ? '320px' : '500px',
                    background: 'white',
                    borderRadius: platform === 'IG' ? '40px' : '8px',
                    border: '8px solid #1e293b',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)'
                }}>
                    {/* Platform Header */}
                    <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--accent)' }} />
                        <div>
                            <p style={{ fontSize: '0.8rem', fontWeight: 700 }}>YourBrand</p>
                            <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Sponsored</p>
                        </div>
                    </div>

                    {/* Ad Image / Placeholder */}
                    <div style={{
                        height: platform === 'IG' ? '320px' : '280px',
                        background: featuresSelections.colorTheme === 'Dark' ? '#0f172a' : '#f1f5f9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem',
                        textAlign: 'center',
                        color: featuresSelections.colorTheme === 'Dark' ? 'white' : 'black'
                    }}>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{aiResult.headline}</h4>
                    </div>

                    {/* Ad Content */}
                    <div style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <Instagram size={20} />
                                <MessageSquare size={20} />
                                <Send size={20} />
                            </div>
                        </div>
                        <p style={{ fontSize: '0.85rem', lineHeight: 1.4, marginBottom: '1rem' }}>
                            <span style={{ fontWeight: 700, marginRight: '0.5rem' }}>YourBrand</span>
                            {aiResult.body}
                        </p>
                        <button className="button button-primary" style={{ width: '100%', padding: '0.5rem' }}>
                            {aiResult.cta}
                        </button>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    className="button button-outline"
                    onClick={handleDownload}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <Download size={18} /> Export Creative Bundle
                </button>
            </div>
        </div>
    );
};

export default PlatformPreview;
