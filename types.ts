
export enum MessageAuthor {
    USER = 'user',
    AI = 'ai',
    SYSTEM = 'system',
}

export interface ChatMessage {
    id: string;
    author: MessageAuthor;
    text: string;
}
