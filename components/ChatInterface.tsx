
import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { MessageAuthor } from '../types';
import FileUploader from './FileUploader';
import Message from './Message';
import { SendIcon, UploadIcon } from './icons/Icons';

function ChatInterface(): React.ReactNode {
    const { messages, isLoading, error, sendMessage, handlePdfUpload, pdfFileName, resetChat } = useChat();
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() && !isLoading) {
            sendMessage(inputValue);
            setInputValue('');
        }
    };

    if (!pdfFileName) {
        return <FileUploader onFileUpload={handlePdfUpload} isLoading={isLoading} error={error} />;
    }

    return (
        <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-4 bg-gray-800 border-b border-gray-700 flex justify-between items-center text-sm">
                <p className="text-gray-300">
                    Document: <span className="font-semibold text-indigo-400">{pdfFileName}</span>
                </p>
                <button
                    onClick={resetChat}
                    className="flex items-center space-x-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-md text-xs text-gray-300 transition-colors"
                >
                    <UploadIcon className="w-4 h-4" />
                    <span>Upload New</span>
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((msg) => (
                    <Message key={msg.id} message={msg} />
                ))}
                {isLoading && messages[messages.length-1]?.author === MessageAuthor.USER && (
                    <Message message={{id: 'thinking', author: MessageAuthor.AI, text: ''}} isLoading={true} />
                )}
                <div ref={messagesEndRef} />
            </div>

            {error && <div className="p-4 text-sm text-red-400 border-t border-gray-700">{error}</div>}

            <div className="p-4 border-t border-gray-700">
                <form onSubmit={handleSubmit} className="flex items-center bg-gray-900 rounded-lg p-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ask a question about the document..."
                        className="flex-1 bg-transparent text-gray-200 placeholder-gray-500 focus:outline-none px-2"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !inputValue.trim()}
                        className="p-2 rounded-md bg-indigo-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-indigo-500 transition-colors"
                    >
                        <SendIcon className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
}

export default ChatInterface;
