import React from 'react';
import { Message } from '../../store/useChatStore';
import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
    message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
    const isAssistant = message.role === 'assistant';

    return (
        <div style={{
            display: 'flex',
            gap: '0.75rem',
            marginBottom: '1rem',
            flexDirection: isAssistant ? 'row' : 'row-reverse',
            alignItems: 'flex-start'
        }}>
            <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: isAssistant ? 'var(--accent)' : '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isAssistant ? 'white' : 'var(--secondary)',
                flexShrink: 0
            }}>
                {isAssistant ? <Bot size={18} /> : <User size={18} />}
            </div>
            <div style={{
                maxWidth: '85%',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                background: isAssistant ? '#f8fafc' : 'var(--accent)',
                color: isAssistant ? '#1e293b' : 'white',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                whiteSpace: 'pre-wrap'
            }}>
                {message.content}
            </div>
        </div>
    );
};

export default ChatMessage;
