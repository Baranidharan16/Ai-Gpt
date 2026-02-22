import React from 'react';
import { useBuilderStore } from '../../../store/useBuilderStore';
import { Layout, Target, MousePointer2 } from 'lucide-react';

const CampaignObjective = () => {
    const { campaignObjective, updateObjective } = useBuilderStore();

    const platforms = [
        { id: 'Instagram', label: 'Instagram' },
        { id: 'Facebook', label: 'Facebook' },
        { id: 'LinkedIn', label: 'LinkedIn' },
        { id: 'Twitter/X', label: 'Twitter/X' },
        { id: 'TV/Display', label: 'TV / Digital Display' },
    ];

    const objectives = [
        { id: 'Brand Awareness', label: 'Brand Awareness' },
        { id: 'Lead Generation', label: 'Lead Generation' },
        { id: 'Conversions', label: 'Direct Conversions' },
        { id: 'Traffic', label: 'Website Traffic' },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 gap-6">
                {/* Platform Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Layout size={16} className="text-blue-600" />
                        Target Platform
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {platforms.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => updateObjective({ platform: p.id })}
                                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${campaignObjective.platform === p.id
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/30'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600'
                                    }`}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Objective Selection */}
                <div className="space-y-3">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Target size={16} className="text-blue-600" />
                        Campaign Objective
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {objectives.map((o) => (
                            <button
                                key={o.id}
                                onClick={() => updateObjective({ objective: o.id })}
                                className={`p-4 rounded-xl border text-center transition-all ${campaignObjective.objective === o.id
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/30'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-600'
                                    }`}
                            >
                                <div className="text-xs font-semibold">{o.label}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* CTA Preference */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <MousePointer2 size={16} className="text-blue-600" />
                        Call-to-Action Preference
                    </label>
                    <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. Try for Free, Shop Now, Get Started"
                        value={campaignObjective.ctaPreference}
                        onChange={(e) => updateObjective({ ctaPreference: e.target.value })}
                    />
                </div>
            </div>
        </div>
    );
};

export default CampaignObjective;
