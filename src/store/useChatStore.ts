import { create } from 'zustand';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

interface ChatState {
    messages: Message[];
    isTyping: boolean;
    isOpen: boolean;
    isFullView: boolean;
    currentStep: number;
    addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
    setTyping: (status: boolean) => void;
    setIsOpen: (status: boolean) => void;
    setIsFullView: (status: boolean) => void;
    setCurrentStep: (step: number) => void;
    clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
    messages: [
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I am AdGen AI Agent, your intelligent Marketing Strategy Assistant. Let's build a high-performing advertisement campaign together.\n\n**Step 1 – Brand Setup**\n\nTo get started, could you tell me your **Brand Name**?",
            timestamp: Date.now(),
        },
    ],
    isTyping: false,
    isOpen: false,
    isFullView: false,
    currentStep: 1,

    addMessage: (message) => set((state) => ({
        messages: [
            ...state.messages,
            {
                ...message,
                id: Math.random().toString(36).substring(7),
                timestamp: Date.now(),
            },
        ],
    })),

    setTyping: (status) => set({ isTyping: status }),
    setIsOpen: (status) => set({ isOpen: status }),
    setIsFullView: (status) => set({ isFullView: status }),
    setCurrentStep: (step) => set({ currentStep: step }),
    clearChat: () => set({
        messages: [],
        isTyping: false,
        currentStep: 1,
    }),
}));
