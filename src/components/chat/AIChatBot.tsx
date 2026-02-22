import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, X, Minimize2, Maximize2 } from 'lucide-react';
import { useChatStore } from '../../store/useChatStore';
import { generateChatResponse } from '../../services/geminiService';
import ChatMessage from './ChatMessage';

const AIChatBot: React.FC = () => {
    const { messages, addMessage, isTyping, setTyping, isOpen, setIsOpen, isFullView, setIsFullView } = useChatStore();
    const [isMinimized, setIsMinimized] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!inputValue.trim() || isTyping) return;

        const userMessage = inputValue;
        setInputValue('');
        addMessage({ role: 'user', content: userMessage });

        setTyping(true);
        try {
            const history = messages.map(msg => ({
                role: (msg.role === 'assistant' ? 'model' : 'user') as "user" | "model",
                parts: [{ text: msg.content }]
            }));

            history.push({ role: 'user', parts: [{ text: userMessage }] });

            const response = await generateChatResponse(history);
            addMessage({ role: 'assistant', content: response });
        } catch (error) {
            addMessage({ role: 'assistant', content: "I'm sorry, I encountered an error. Please try again." });
        } finally {
            setTyping(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => {
                    setIsOpen(true);
                    setIsFullView(false);
                }}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--accent), #7c3aff)',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >
                <MessageSquare size={30} />
            </button>
        );
    }

    return (
        <>
            {isFullView && (
                <div
                    onClick={() => {
                        setIsFullView(false);
                        setIsOpen(false);
                    }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(5, 7, 15, 0.8)',
                        backdropFilter: 'blur(8px)',
                        zIndex: 999
                    }}
                />
            )}
            <div style={{
                position: 'fixed',
                bottom: isFullView ? '50%' : '2rem',
                right: isFullView ? '50%' : '2rem',
                transform: isFullView ? 'translate(50%, 50%)' : 'none',
                width: isFullView ? '90vw' : '400px',
                maxWidth: isFullView ? '1200px' : '400px',
                height: isFullView ? '85vh' : (isMinimized ? '60px' : '600px'),
                background: '#05070f',
                borderRadius: '24px',
                boxShadow: isFullView ? '0 0 64px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                zIndex: 1000,
                overflow: 'hidden',
                transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                {/* Header */}
                <div style={{
                    padding: '1.25rem 1.5rem',
                    background: 'linear-gradient(90deg, #05070f, #0f1424)',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '10px', height: '10px', borderRadius: '50%', background: '#00ff88',
                            boxShadow: '0 0 10px #00ff88'
                        }} />
                        <span style={{ fontWeight: 700, letterSpacing: '0.02em', fontSize: '1.1rem' }}>ADGEN AI INTEL</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        {!isFullView && (
                            <button
                                onClick={() => setIsMinimized(!isMinimized)}
                                style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer', padding: '6px', borderRadius: '8px' }}
                            >
                                {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
                            </button>
                        )}
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setIsFullView(false);
                            }}
                            style={{ background: 'rgba(255,100,100,0.1)', border: 'none', color: '#ff6b6b', cursor: 'pointer', padding: '6px', borderRadius: '8px' }}
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {!isMinimized && (
                    <div style={{ flex: 1, position: 'relative' }}>
                        <iframe
                            src="/adgenai.html"
                            style={{
                                width: '100%',
                                height: '100%',
                                border: 'none',
                            }}
                            title="AdGen AI Assistant"
                        />
                    </div>
                )}
            </div>
        </>
    );
};

export default AIChatBot;
