import React, { useEffect, useState } from 'react';
import { useBuilderStore } from '../../../store/useBuilderStore';
import { generateAdCreative } from '../../../services/geminiService';
import { Sparkles, Loader2, Wand2, RefreshCw, CheckCircle } from 'lucide-react';

const AIGeneration = () => {
    const {
        brandDetails,
        productDetails,
        campaignObjective,
        aiResult,
        setAiResult,
        isGenerating,
        setIsGenerating,
        featuresSelections
    } = useBuilderStore();

    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        setIsGenerating(true);
        setError(null);
        try {
            const input = {
                timePeriod: brandDetails.tone || 'Modern',
                colorTheme: brandDetails.brandColors || 'Default',
                background: 'Clean / Professional',
                slogan: brandDetails.brandName || 'Our Product',
                adType: campaignObjective.platform || 'General',
                cropSize: '1080x1080',
            };

            const result = await generateAdCreative(input);
            setAiResult(result);
        } catch (err) {
            setError('Generation failed. Please check your connection and try again.');
            console.error(err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[400px] flex flex-col items-center justify-center">
            {!aiResult && !isGenerating ? (
                <div className="text-center space-y-6 max-w-md mx-auto">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                        <Wand2 size={40} className="text-blue-600" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-slate-800">Ready to Generate?</h3>
                        <p className="text-slate-500">Our AI will analyze your brand and product details to create a high-conversion ad creative.</p>
                    </div>
                    <button
                        onClick={handleGenerate}
                        className="button button-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-3 group"
                    >
                        <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                        Generate Ad Creative
                    </button>
                </div>
            ) : isGenerating ? (
                <div className="text-center space-y-6">
                    <div className="relative">
                        <div className="w-24 h-24 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
                        <Wand2 size={32} className="text-blue-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold text-slate-800">Generating Excellence...</h3>
                        <div className="flex flex-col gap-2 max-w-[250px] mx-auto">
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 animate-[loading_2s_ease-in-out_infinite]" style={{ width: '60%' }} />
                            </div>
                            <p className="text-xs text-slate-400">Crafting headlines & visual concepts</p>
                        </div>
                    </div>
                </div>
            ) : aiResult ? (
                <div className="w-full space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle size={20} className="text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800">Generation Complete</h3>
                                <p className="text-sm text-slate-500">Preview your high-conversion creative below.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleGenerate}
                            className="px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <RefreshCw size={16} />
                            Re-generate
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="card border-blue-100 bg-blue-50/30 space-y-4">
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Headline</span>
                                <p className="text-lg font-bold text-slate-900 leading-tight">{aiResult.headline}</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Primary Text</span>
                                <p className="text-sm text-slate-700 leading-relaxed">{aiResult.body}</p>
                            </div>
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Call to Action</span>
                                <div className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold">
                                    {aiResult.cta}
                                </div>
                            </div>
                        </div>

                        <div className="card space-y-4">
                            <div className="space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Strategist Advice</span>
                                <p className="text-sm text-slate-600 italic">"{aiResult.advice}"</p>
                            </div>
                            <div className="space-y-1 pt-2 border-t border-slate-100">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Visual Concept</span>
                                <p className="text-xs text-slate-500">{aiResult.visualPrompt}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}

            {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-medium">
                    {error}
                </div>
            )}
        </div>
    );
};

export default AIGeneration;
