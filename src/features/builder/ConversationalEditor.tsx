import React, { useState } from 'react';
import { Send, Sparkles, Loader2, MessageSquare } from 'lucide-react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { refineAdCreative } from '../../services/geminiService';

const ConversationalEditor = () => {
    const [input, setInput] = useState('');
    const {
        aiResult,
        setAiResult,
        featuresSelections,
        isGenerating,
        setIsGenerating
    } = useBuilderStore();

    const handleRefine = async () => {
        if (!input.trim() || !aiResult || isGenerating) return;

        setIsGenerating(true);
        try {
            const refined = await refineAdCreative(aiResult, input, {
                ...featuresSelections,
                cropSize: featuresSelections.crop
            });
            setAiResult(refined);
            setInput('');
        } catch (error) {
            alert("Refinement failed. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                <MessageSquare size={20} color="var(--accent)" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Conversational Editor</h3>
            </div>

            <div style={{
                background: '#f8fafc',
                padding: '1rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: 'var(--secondary)',
                border: '1px dashed var(--border)'
            }}>
                <Sparkles size={16} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Ask me to change the tone, shorten the headline, or focus on a different benefit.
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleRefine()}
                    placeholder="e.g., 'Make it more urgent' or 'Focus on the price'"
                    style={{
                        flex: 1,
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius)',
                        border: '1px solid var(--border)',
                        fontSize: '0.95rem'
                    }}
                    disabled={isGenerating}
                />
                <button
                    className="button button-primary"
                    onClick={handleRefine}
                    disabled={isGenerating || !input.trim()}
                    style={{ padding: '0.75rem 1.25rem' }}
                >
                    {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
            </div>
        </div>
    );
};

export default ConversationalEditor;
