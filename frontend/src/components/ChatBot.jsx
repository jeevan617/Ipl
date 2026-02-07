import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi there! 👋 I'm your IPL Assistant. Ask me anything about using this app!", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInputValue("");

        // Simple Bot Logic
        setTimeout(() => {
            let botResponseText = "I'm not sure about that. Try asking about 'prediction' or 'account'.";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponseText = "Hello! Ready to predict some cricket scores?";
            } else if (lowerInput.includes('predict') || lowerInput.includes('score')) {
                botResponseText = "To predict a score, log in and head to the prediction page where you can enter match details.";
            } else if (lowerInput.includes('login') || lowerInput.includes('signup') || lowerInput.includes('account')) {
                botResponseText = "You can access your account via the Login/Signup buttons in the top right corner.";
            } else if (lowerInput.includes('ipl')) {
                botResponseText = "IPL is super exciting! Our AI model helps you guess the first innings score.";
            } else if (lowerInput.includes('help')) {
                botResponseText = "I can help you with: \n- How to predict scores\n- Logging in\n- About the project";
            }

            const botMsg = { id: Date.now() + 1, text: botResponseText, sender: 'bot' };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            <div
                className={`
                    w-80 md:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl mb-4 overflow-hidden transition-all duration-300 pointer-events-auto
                    ${isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95 h-0 mb-0'}
                `}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-white">
                        <MessageCircle size={20} />
                        <span className="font-bold">IPL Assistant</span>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-white/80 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Messages Area */}
                <div className="h-80 overflow-y-auto p-4 space-y-4 bg-slate-800/50">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`
                                    max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-line
                                    ${msg.sender === 'user'
                                        ? 'bg-blue-600 text-white rounded-br-none'
                                        : 'bg-slate-700 text-slate-200 rounded-bl-none'}
                                `}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-700 flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                    <button
                        type="submit"
                        className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors disabled:opacity-50"
                        disabled={!inputValue.trim()}
                    >
                        <Send size={18} />
                    </button>
                </form>
            </div>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="pointer-events-auto p-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full shadow-lg shadow-blue-600/25 transition-transform hover:scale-110 active:scale-95 flex items-center justify-center transform group"
            >
                {isOpen ? (
                    <X size={24} />
                ) : (
                    <MessageCircle size={24} className="group-hover:animate-pulse" />
                )}
            </button>
        </div>
    );
};

export default ChatBot;
