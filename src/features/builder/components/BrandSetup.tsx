import React from 'react';
import { useBuilderStore } from '../../../store/useBuilderStore';
import { Type, Palette, Image as ImageIcon, Briefcase, Sparkles } from 'lucide-react';

const BrandSetup = () => {
    const { brandDetails, updateBrand } = useBuilderStore();

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            updateBrand({ logo: e.target.files[0] });
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Brand Name */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Briefcase size={16} className="text-blue-600" />
                        Brand Name
                    </label>
                    <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. AdGen AI"
                        value={brandDetails.brandName}
                        onChange={(e) => updateBrand({ brandName: e.target.value })}
                    />
                </div>

                {/* Brand Tone */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Type size={16} className="text-blue-600" />
                        Brand Tone
                    </label>
                    <select
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none bg-white"
                        value={brandDetails.tone}
                        onChange={(e) => updateBrand({ tone: e.target.value })}
                    >
                        <option value="">Select Tone</option>
                        <option value="Professional">Professional</option>
                        <option value="Witty">Witty</option>
                        <option value="Empathetic">Empathetic</option>
                        <option value="Urgent">Urgent</option>
                        <option value="Minimalist">Minimalist</option>
                    </select>
                </div>

                {/* Brand Colors */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Palette size={16} className="text-blue-600" />
                        Brand Colors
                    </label>
                    <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. Blue and White (#0047AB, #FFFFFF)"
                        value={brandDetails.brandColors}
                        onChange={(e) => updateBrand({ brandColors: e.target.value })}
                    />
                </div>

                {/* Brand Logo */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <ImageIcon size={16} className="text-blue-600" />
                        Brand Logo
                    </label>
                    <div className="relative group">
                        <input
                            type="file"
                            id="logo-upload"
                            className="hidden"
                            onChange={handleLogoChange}
                            accept="image/*"
                        />
                        <label
                            htmlFor="logo-upload"
                            className="flex items-center justify-center w-full p-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all text-slate-500 group-hover:text-blue-600"
                        >
                            <div className="flex items-center gap-2">
                                <ImageIcon size={18} />
                                <span className="text-sm font-medium">
                                    {brandDetails.logo ? brandDetails.logo.name : 'Upload Brand Logo'}
                                </span>
                            </div>
                        </label>
                    </div>
                </div>
            </div>

            {/* Brand Ideology/Slogan (Shared from featuresSelections in store) */}
            <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                    <Sparkles size={16} className="text-blue-600" />
                    Brand Ideology / Slogan
                </label>
                <textarea
                    className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none min-h-[100px]"
                    placeholder="What does your brand stand for? Or enter your slogan."
                // Note: The store has slogan in featuresSelections, but for simplicity we can treat it as part of setup
                />
            </div>
        </div>
    );
};

export default BrandSetup;
