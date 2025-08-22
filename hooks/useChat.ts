
import { useState, useCallback } from 'react';
import { type ChatMessage, MessageAuthor } from '../types';
import { type PageContent, extractTextFromPdf } from '../services/pdfService';
import { getAiResponseStream } from '../services/geminiService';

export const useChat = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pdfContext, setPdfContext] = useState<PageContent[] | null>(null);
    const [pdfFileName, setPdfFileName] = useState<string | null>(null);

    const handlePdfUpload = useCallback(async (file: File) => {
        setIsLoading(true);
        setError(null);
        setMessages([]);
        setPdfContext(null);
        setPdfFileName(null);
        
        try {
            const pages = await extractTextFromPdf(file);
            setPdfContext(pages);
            setPdfFileName(file.name);
            setMessages([
                {
                    id: 'system-1',
                    author: MessageAuthor.SYSTEM,
                    text: `Successfully processed "${file.name}". You can now ask questions about its content.`,
                }
            ]);
        } catch (e) {
            console.error(e);
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
            setError(`Failed to process PDF: ${errorMessage}`);
            setMessages([{
                id: 'error-1',
                author: MessageAuthor.SYSTEM,
                text: `Error processing PDF. Please try a different file.`,
            }]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const sendMessage = useCallback(async (text: string) => {
        if (!pdfContext || !pdfFileName) {
            setError('Please upload a PDF document before asking questions.');
            return;
        }

        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            author: MessageAuthor.USER,
            text,
        };
        
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        setError(null);

        const aiMessageId = `ai-${Date.now()}`;
        // Add a placeholder for the AI response
        setMessages(prev => [...prev, { id: aiMessageId, author: MessageAuthor.AI, text: '' }]);

        try {
            const stream = await getAiResponseStream(text, pdfContext, pdfFileName);

            for await (const chunk of stream) {
                const chunkText = chunk.text;
                setMessages(prev => prev.map(msg => 
                    msg.id === aiMessageId ? { ...msg, text: msg.text + chunkText } : msg
                ));
            }
        } catch (e) {
            console.error(e);
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
            setError(`Failed to get AI response: ${errorMessage}`);
            setMessages(prev => prev.map(msg => 
                msg.id === aiMessageId ? { ...msg, text: `Sorry, I encountered an error: ${errorMessage}` } : msg
            ));
        } finally {
            setIsLoading(false);
        }
    }, [pdfContext, pdfFileName]);
    
    const resetChat = useCallback(() => {
        setMessages([]);
        setPdfContext(null);
        setPdfFileName(null);
        setError(null);
        setIsLoading(false);
    }, []);

    return { messages, isLoading, error, sendMessage, handlePdfUpload, pdfFileName, resetChat };
};
