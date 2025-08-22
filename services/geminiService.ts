
import { GoogleGenAI } from "@google/genai";
import { type PageContent } from './pdfService';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const formatContext = (pages: PageContent[], fileName: string): string => {
    return pages.map(page => 
        `---
[Source: ${fileName}, Page: ${page.pageNumber}]
${page.textContent}
---`
    ).join('\n\n');
};

const createPrompt = (context: string, question: string): string => {
    return `You are an expert AI assistant for a student. Your task is to answer the user's question based ONLY on the provided context from their course materials.
Your answer must be clear, concise, and directly address the question.
After providing the answer, you MUST cite the page numbers and source document names from the metadata of the context passages you used. Format the citations clearly (e.g., [Source: document.pdf, Page: 5]).
If the answer cannot be found in the provided context, state that clearly and do not try to answer from your own knowledge.

CONTEXT:
${context}

QUESTION:
${question}

ANSWER:
`;
};


export const getAiResponseStream = async (
    question: string,
    pdfContext: PageContent[],
    fileName: string
) => {
    const formattedContext = formatContext(pdfContext, fileName);
    const prompt = createPrompt(formattedContext, question);

    const stream = await ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.2, // Lower temperature for more factual, less creative answers
        },
    });

    return stream;
};
