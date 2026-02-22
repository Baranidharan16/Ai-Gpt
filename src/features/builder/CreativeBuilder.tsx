import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { clsx } from 'clsx';
import {
    CheckCircle2,
    ChevronRight,
    ChevronLeft,
} from 'lucide-react';

import BrandSetup from './components/BrandSetup';
import ProductDetails from './components/ProductDetails';
import CampaignObjective from './components/CampaignObjective';
import AIGeneration from './components/AIGeneration';
import VariantEngine from './components/VariantEngine';
import ConversationalEditor from './ConversationalEditor';
import PlatformPreview from './PlatformPreview';

const steps = [
    'Brand Setup',
    'Product Details',
    'Campaign Objective',
    'AI Generation',
    'Variant Engine',
    'Conversational Editor',
    'Platform Preview',
    'Export'
];

const CreativeBuilder = () => {
    const {
        currentStep,
        nextStep,
        prevStep,
        setStep,
        aiResult
    } = useBuilderStore();

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <BrandSetup />;
            case 2:
                return <ProductDetails />;
            case 3:
                return <CampaignObjective />;
            case 4:
                return <AIGeneration />;
            case 5:
                return <VariantEngine />;
            case 6:
                return <ConversationalEditor />;
            case 7:
                return <PlatformPreview />;
            case 8:
                return (
                    <div className="text-center py-12 space-y-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 size={32} className="text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">Ready to Launch!</h2>
                        <p className="text-slate-500 max-w-md mx-auto">
                            Your campaign creative is finalized and ready for export. You can now download the creative bundle for your selected platforms.
                        </p>
                        <button
                            className="button button-primary px-8 py-3 rounded-full font-bold"
                            onClick={() => window.alert("Creative Exported Successfully!")}
                        >
                            Export Creative Bundle
                        </button>
                    </div>
                );
            default:
                return <BrandSetup />;
        }
    };

    const isNextDisabled = () => {
        if (currentStep === 4 && !aiResult) return true;
        return false;
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="builder-header mb-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Campaign Builder</h1>
                        <p className="text-slate-500 mt-1">Transform your brand vision into high-conversion ad creatives.</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm font-medium">
                        <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        AI Agent Active
                    </div>
                </div>

                {/* Stepper */}
                <div className="flex items-center justify-between relative">
                    {/* Stepper Line Background */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />

                    {steps.map((step, index) => {
                        const stepNumber = index + 1;
                        const isActive = currentStep === stepNumber;
                        const isCompleted = currentStep > stepNumber;

                        return (
                            <div
                                key={step}
                                onClick={() => isCompleted && setStep(stepNumber)}
                                className={clsx(
                                    "relative z-10 flex flex-col items-center group",
                                    isCompleted ? "cursor-pointer" : "cursor-default"
                                )}
                            >
                                <div className={clsx(
                                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                                    isActive ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30 ring-4 ring-blue-50" :
                                        isCompleted ? "bg-green-500 border-green-500 text-white" :
                                            "bg-white border-slate-200 text-slate-400"
                                )}>
                                    {isCompleted ? <CheckCircle2 size={20} /> : <span className="text-sm font-bold">{stepNumber}</span>}
                                </div>
                                <span className={clsx(
                                    "absolute top-12 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-300",
                                    isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-slate-400"
                                )}>
                                    {step}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden mt-16">
                <div className="p-8 md:p-12 min-h-[500px]">
                    {renderStep()}
                </div>

                <div className="border-t border-slate-100 p-6 md:p-8 bg-slate-50/50 flex justify-between items-center">
                    <button
                        onClick={prevStep}
                        className={clsx(
                            "flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all",
                            currentStep === 1 ? "opacity-0 pointer-events-none" : "text-slate-600 hover:bg-white hover:shadow-sm"
                        )}
                    >
                        <ChevronLeft size={20} />
                        Previous
                    </button>

                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-slate-400">Step {currentStep} of {steps.length}</span>
                        <button
                            onClick={nextStep}
                            disabled={isNextDisabled() || currentStep === 8}
                            className={clsx(
                                "flex items-center gap-2 px-8 py-2.5 rounded-xl font-bold transition-all",
                                isNextDisabled() || currentStep === 8
                                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                            )}
                        >
                            {currentStep === 7 ? 'Finalize' : currentStep === 8 ? 'Complete' : 'Continue'}
                            {currentStep < 8 && <ChevronRight size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreativeBuilder;

