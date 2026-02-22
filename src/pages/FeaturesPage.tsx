import React from 'react';
import {
    History,
    Palette,
    Image as ImageIcon,
    Layout,
    Type,
    Target,
    ChevronRight,
    Sparkles,
    Loader2
} from 'lucide-react';
import { clsx } from 'clsx';
import { useBuilderStore } from '../store/useBuilderStore';
import { generateAdCreative } from '../services/geminiService';
import ConversationalEditor from '../features/builder/ConversationalEditor';
import PlatformPreview from '../features/builder/PlatformPreview';

const FeaturesPage = () => {
    const {
        featuresSelections,
        updateFeatures,
        isGenerating,
        setIsGenerating,
        aiResult,
        setAiResult
    } = useBuilderStore();

    const options = {
        timePeriod: ['70\'s', '80\'s', '90\'s', '20\'s'],
        colorTheme: ['Dark', 'Light'],
        background: ['Aesthetic', 'Cool', 'Spiritual', 'Flames'],
        adType: ['Dress', 'Food', 'Product-based'],
        crop: ['Small (Feed)', 'Medium (Story)', 'Large (Billboard)']
    };

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const result = await generateAdCreative({
                timePeriod: featuresSelections.timePeriod,
                colorTheme: featuresSelections.colorTheme,
                background: featuresSelections.background,
                slogan: featuresSelections.slogan,
                adType: featuresSelections.adType,
                cropSize: featuresSelections.crop
            });
            setAiResult(result);
            // Scroll to results
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        } catch (error) {
            alert("AI Generation failed. Please check your API key.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>Configure Your Ad Style</h1>
                <p style={{ color: 'var(--secondary)', fontSize: '1.2rem' }}>Choose the foundational elements for your AI-generated creative.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <History size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>1. Time Period</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {options.timePeriod.map(t => (
                                <button
                                    key={t}
                                    onClick={() => updateFeatures({ timePeriod: t })}
                                    className={clsx('button', featuresSelections.timePeriod === t ? 'button-primary' : 'button-outline')}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <Palette size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>2. Color Recommendation</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {options.colorTheme.map(c => (
                                <button
                                    key={c}
                                    onClick={() => updateFeatures({ colorTheme: c })}
                                    className={clsx('button', featuresSelections.colorTheme === c ? 'button-primary' : 'button-outline')}
                                    style={{ flex: 1 }}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <ImageIcon size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>3. Background Template</h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                            {options.background.map(b => (
                                <button
                                    key={b}
                                    onClick={() => updateFeatures({ background: b })}
                                    className={clsx('button', featuresSelections.background === b ? 'button-primary' : 'button-outline')}
                                >
                                    {b}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <Type size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>4. Brand Slogan & Ideology</h3>
                        </div>
                        <textarea
                            placeholder="Enter your brand's basic ideology or slogan..."
                            value={featuresSelections.slogan}
                            onChange={(e) => updateFeatures({ slogan: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: 'var(--radius)',
                                border: '1px solid var(--border)',
                                minHeight: '100px',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <Target size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>5. Ad Type</h3>
                        </div>
                        <select
                            value={featuresSelections.adType}
                            onChange={(e) => updateFeatures({ adType: e.target.value })}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius)',
                                border: '1px solid var(--border)',
                                background: 'white'
                            }}
                        >
                            <option value="">Select industry type...</option>
                            {options.adType.map(a => <option key={a} value={a}>{a}</option>)}
                        </select>
                    </div>

                    <div className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <Layout size={20} color="var(--accent)" />
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>6. Ad Crop & Font Size</h3>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {options.crop.map(cr => (
                                <button
                                    key={cr}
                                    onClick={() => updateFeatures({ crop: cr })}
                                    className={clsx('button', featuresSelections.crop === cr ? 'button-primary' : 'button-outline')}
                                    style={{ fontSize: '0.8rem', padding: '0.5rem' }}
                                >
                                    {cr}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                <button
                    className="button button-primary"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    style={{ padding: '1rem 3rem', fontSize: '1.2rem', display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}
                >
                    {isGenerating ? (
                        <>
                            <Loader2 size={24} className="animate-spin" />
                            AI is Thinking...
                        </>
                    ) : (
                        <>
                            Proceed to AI Generation <ChevronRight size={24} />
                        </>
                    )}
                </button>
            </div>

            {aiResult && (
                <div style={{ marginTop: '6rem', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                    <ConversationalEditor />
                    {/* Creative Output Container */}
                    <div className="card" style={{ padding: '3rem', border: '2px solid var(--accent)', background: 'var(--background)' }}>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{
                                    padding: '1.5rem',
                                    background: featuresSelections.colorTheme === 'Dark' ? '#0f172a' : '#f8fafc',
                                    color: featuresSelections.colorTheme === 'Dark' ? 'white' : 'black',
                                    borderRadius: '12px',
                                    minHeight: '400px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    textAlign: 'center',
                                    border: '1px solid var(--border)'
                                }}>
                                    <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800 }}>{aiResult.headline}</h2>
                                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>{aiResult.body}</p>
                                    <button className="button button-primary" style={{ alignSelf: 'center', padding: '0.75rem 2rem' }}>{aiResult.cta}</button>
                                </div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--secondary)', marginTop: '1rem', fontStyle: 'italic' }}>
                                    AI Visual Concept: {aiResult.visualPrompt}
                                </p>
                            </div>
                        </div>
                    </div>

                    <PlatformPreview />

                    {/* AI Strategic Advice */}
                    <div style={{
                        padding: '3rem',
                        background: 'var(--primary)',
                        color: 'white',
                        borderRadius: '24px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', justifyContent: 'center' }}>
                            <Sparkles size={32} color="var(--accent)" />
                            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>AI Strategic Advice</h2>
                        </div>
                        <div style={{
                            background: 'rgba(255,255,255,0.05)',
                            padding: '2rem',
                            borderRadius: '16px',
                            lineHeight: 1.8,
                            fontSize: '1.1rem',
                            whiteSpace: 'pre-line',
                            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
                        }}>
                            {aiResult.advice}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FeaturesPage;
