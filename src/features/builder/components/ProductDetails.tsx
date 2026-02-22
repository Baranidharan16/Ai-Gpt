import React from 'react';
import { useBuilderStore } from '../../../store/useBuilderStore';
import { ShoppingBag, Star, AlertCircle, Users } from 'lucide-react';

const ProductDetails = () => {
    const { productDetails, updateProduct } = useBuilderStore();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Name */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <ShoppingBag size={16} className="text-blue-600" />
                        Product/Service Name
                    </label>
                    <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. AdGen AI"
                        value={productDetails.productName}
                        onChange={(e) => updateProduct({ productName: e.target.value })}
                    />
                </div>

                {/* Target Audience */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Users size={16} className="text-blue-600" />
                        Target Audience
                    </label>
                    <input
                        type="text"
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
                        placeholder="e.g. Small business owners, Marketers"
                        value={productDetails.targetAudience}
                        onChange={(e) => updateProduct({ targetAudience: e.target.value })}
                    />
                </div>

                {/* Features & USPs */}
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <Star size={16} className="text-blue-600" />
                        Key Features & Unique Selling Propositions
                    </label>
                    <textarea
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none min-h-[100px]"
                        placeholder="List the main features that make your product stand out..."
                        value={productDetails.features}
                        onChange={(e) => updateProduct({ features: e.target.value })}
                    />
                </div>

                {/* Pain Points */}
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                        <AlertCircle size={16} className="text-blue-600" />
                        Customer Pain Points
                    </label>
                    <textarea
                        className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none min-h-[100px]"
                        placeholder="What problems does your product solve for the customer?"
                        value={productDetails.painPoints}
                        onChange={(e) => updateProduct({ painPoints: e.target.value })}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
