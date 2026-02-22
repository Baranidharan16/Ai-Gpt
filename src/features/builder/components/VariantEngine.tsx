import React from 'react';
import { useBuilderStore } from '../../../store/useBuilderStore';
import { Layers, Zap, Shield, Heart, Target } from 'lucide-react';

const VariantEngine = () => {
    const { aiResult } = useBuilderStore();

    if (!aiResult) return null;

    const variants = [
        {
            type: 'Emotional',
            icon: Heart,
            color: 'text-rose-600',
            bg: 'bg-rose-50',
            border: 'border-rose-100',
            description: 'Focuses on connecting with the audience on a personal level.'
        },
        {
            type: 'Urgency',
            icon: Zap,
            color: 'text-amber-600',
            bg: 'bg-amber-50',
            border: 'border-amber-100',
            description: 'Uses scarcity and time-limited language to drive immediate action.'
        },
        {
            type: 'Authority',
            icon: Shield,
            color: 'text-indigo-600',
            bg: 'bg-indigo-50',
            border: 'border-indigo-100',
            description: 'Leverages social proof and professional expertise.'
        },
        {
            type: 'High-conversion',
            icon: Target,
            color: 'text-emerald-600',
            bg: 'bg-emerald-50',
            border: 'border-emerald-100',
            description: 'A balanced approach optimized for the best overall performance.'
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Layers size={22} className="text-blue-600" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Variant Intelligence Engine</h3>
                    <p className="text-sm text-slate-500">Generate psychological variations optimized for different user segments.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {variants.map((v) => (
                    <div
                        key={v.type}
                        className={`p-5 rounded-2xl border ${v.border} ${v.bg} transition-all hover:shadow-md cursor-pointer group`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <v.icon size={18} className={v.color} />
                                <span className={`font-bold ${v.color}`}>{v.type}</span>
                            </div>
                            <div className="text-[10px] font-bold px-2 py-1 rounded bg-white/80 text-slate-500 border border-slate-100">
                                AI OPTIMIZED
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 mb-4">{v.description}</p>

                        {/* Mock Variant Content */}
                        <div className="p-3 bg-white/50 rounded-xl border border-white/80 text-xs text-slate-500 italic">
                            Select to generate this variant...
                        </div>

                        <button className="mt-4 w-full py-2 bg-white text-slate-700 rounded-lg text-xs font-bold border border-slate-200 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                            Generate {v.type} Variant
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VariantEngine;
