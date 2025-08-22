
import React from 'react';
import ChatInterface from './components/ChatInterface';

function App(): React.ReactNode {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-4xl h-[90vh] flex flex-col bg-gray-800 shadow-2xl rounded-2xl border border-gray-700">
                <header className="p-4 border-b border-gray-700 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center font-bold text-xl">
                        🤖
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Personal Study-Buddy</h1>
                        <p className="text-sm text-gray-400">Your Google Cloud RAG Assistant for Coursework</p>
                    </div>
                </header>
                <ChatInterface />
            </div>
            <footer className="text-center p-4 text-gray-500 text-xs">
                <p>Powered by Google Gemini & React. Not for commercial use.</p>
            </footer>
        </div>
    );
}

export default App;
