import { create } from 'zustand';
import { AdCreativeResult } from '../services/geminiService';

interface BrandDetails {
  brandName: string;
  tone: string;
  brandColors: string;
  logo: File | null;
}

interface ProductDetails {
  productName: string;
  features: string;
  painPoints: string;
  targetAudience: string;
}

interface CampaignObjective {
  platform: string;
  objective: string;
  ctaPreference: string;
}

interface CreativeOutput {
  headline: string;
  body: string;
  cta: string;
  variations: string[];
  performanceScore: number;
}

interface BuilderState {
  currentStep: number;
  brandDetails: BrandDetails;
  productDetails: ProductDetails;
  campaignObjective: CampaignObjective;
  creativeOutput: CreativeOutput | null;

  // New AI Fields
  aiResult: AdCreativeResult | null;
  isGenerating: boolean;
  featuresSelections: {
    timePeriod: string;
    colorTheme: string;
    background: string;
    adType: string;
    crop: string;
    slogan: string;
  };

  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateBrand: (details: Partial<BrandDetails>) => void;
  updateProduct: (details: Partial<ProductDetails>) => void;
  updateObjective: (details: Partial<CampaignObjective>) => void;
  setCreativeOutput: (output: CreativeOutput) => void;
  setAiResult: (result: AdCreativeResult | null) => void;
  setIsGenerating: (status: boolean) => void;
  updateFeatures: (features: Partial<BuilderState['featuresSelections']>) => void;
  resetBuilder: () => void;
}

const initialBrandDetails = {
  brandName: '',
  tone: '',
  brandColors: '',
  logo: null,
};

const initialProductDetails = {
  productName: '',
  features: '',
  painPoints: '',
  targetAudience: '',
};

const initialCampaignObjective = {
  platform: '',
  objective: '',
  ctaPreference: '',
};

const initialFeaturesSelections = {
  timePeriod: '',
  colorTheme: '',
  background: '',
  adType: '',
  crop: '',
  slogan: '',
};

export const useBuilderStore = create<BuilderState>((set) => ({
  currentStep: 1,
  brandDetails: initialBrandDetails,
  productDetails: initialProductDetails,
  campaignObjective: initialCampaignObjective,
  creativeOutput: null,

  aiResult: null,
  isGenerating: false,
  featuresSelections: initialFeaturesSelections,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 8) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),

  updateBrand: (details) => set((state) => ({
    brandDetails: { ...state.brandDetails, ...details }
  })),

  updateProduct: (details) => set((state) => ({
    productDetails: { ...state.productDetails, ...details }
  })),

  updateObjective: (details) => set((state) => ({
    campaignObjective: { ...state.campaignObjective, ...details }
  })),

  setCreativeOutput: (output) => set({ creativeOutput: output }),

  setAiResult: (result) => set({ aiResult: result }),
  setIsGenerating: (status) => set({ isGenerating: status }),
  updateFeatures: (features) => set((state) => ({
    featuresSelections: { ...state.featuresSelections, ...features }
  })),

  resetBuilder: () => set({
    currentStep: 1,
    brandDetails: initialBrandDetails,
    productDetails: initialProductDetails,
    campaignObjective: initialCampaignObjective,
    creativeOutput: null,
    aiResult: null,
    isGenerating: false,
    featuresSelections: initialFeaturesSelections,
  }),
}));
