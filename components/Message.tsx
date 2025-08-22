
import React from 'react';
import { type ChatMessage, MessageAuthor } from '../types';

interface MessageProps {
    message: ChatMessage;
    isLoading?: boolean;
}

const formatText = (text: string) => {
    // Basic markdown for bolding **text**
    const bolded = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Replace newlines with <br> tags for rendering
    const withLineBreaks = bolded.replace(/\n/g, '<br />');
    // Highlight citations like [Source: document.pdf, Page: 5]
    const withCitations = withLineBreaks.replace(/(\[Source:.*?\])/g, '<span class="bg-gray-700 text-indigo-300 text-xs font-mono py-1 px-2 rounded-md">$1</span>');
    return withCitations;
};


function Message({ message, isLoading = false }: MessageProps): React.ReactNode {
    const isUser = message.author === MessageAuthor.USER;
    const isAI = message.author === MessageAuthor.AI;
    const isSystem = message.author === MessageAuthor.SYSTEM;

    if (isSystem) {
        return (
            <div className="text-center text-sm text-gray-500 italic my-2">
                {message.text}
            </div>
        );
    }
    
    const ThinkingIndicator = () => (
        <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
        </div>
    );

    return (
        <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${isUser ? 'bg-indigo-600' : 'bg-gray-600'}`}>
                {isUser ? 'You' : 'AI'}
            </div>
            <div className={`max-w-[75%] p-4 rounded-xl ${isUser ? 'bg-indigo-700 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`}>
                 {isLoading && !message.text ? (
                    <ThinkingIndicator />
                ) : (
                   <p className="text-gray-200 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatText(message.text) }}></p>
                )}
            </div>
        </div>
    );
}

export default Message;
