import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Sparkles, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageBubble } from './MessageBubble';
import { sendMessage, type Source } from '../api';

interface Message {
    id: string;
    content: string;
    isUser: boolean;
    timestamp: string;
}

interface ChatInterfaceProps {
    onClose?: () => void;
}

export function ChatInterface({ onClose }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 'welcome',
            content: "👋 Welcome to Lush Garden Resort! I'm LushBot.\n\nAsk me about our facilities, villas, or bookings!",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState<string | undefined>(undefined);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    // Safety check: specific fix for loading indicator persisting
    // If the last message is from the bot, ensure loading is off
    useEffect(() => {
        if (messages.length > 0) {
            const lastMsg = messages[messages.length - 1];
            if (!lastMsg.isUser && isLoading) {
                setIsLoading(false);
            }
        }
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            content: inputValue,
            isUser: true,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await sendMessage(userMsg.content, sessionId);

            setSessionId(response.session_id);

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                content: response.answer,
                isUser: false,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, botMsg]);
        } catch (error) {
            console.error(error);
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                content: "I'm sorry, I seem to be having trouble connecting to my brain right now. Please try again later.",
                isUser: false,
                timestamp: new Date().toLocaleTimeString()
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full w-full bg-slate-50 font-sans">
            {/* Gradient Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white text-center relative shrink-0">
                <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-2">
                        <Leaf className="text-yellow-300 w-5 h-5 fill-current" />
                        <h1 className="text-xl font-bold tracking-wide">LushBot</h1>
                    </div>
                    <p className="text-xs text-blue-100 font-medium tracking-wider uppercase">Your Lush Garden Resort Assistant</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
                    >
                        <span className="sr-only">Close</span>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                <AnimatePresence>
                    {messages.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
                            <Sparkles className="w-12 h-12 text-blue-400 mb-3" />
                            <p className="text-slate-500">How can I help you today?</p>
                        </div>
                    )}
                    {messages.map((msg) => (
                        <MessageBubble
                            key={msg.id}
                            content={msg.content}
                            isUser={msg.isUser}
                        />
                    ))}
                    {isLoading && (
                        <motion.div
                            key="typing-indicator"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center gap-2 text-slate-400 text-xs ml-2"
                        >
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>LushBot is typing...</span>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100 shrink-0">
                <div className="flex items-center gap-2 bg-white rounded-full border border-slate-200 px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-400 transition-all">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about Lush Garden Resort..."
                        className="flex-1 bg-transparent border-none outline-none text-slate-700 placeholder-slate-400 text-sm h-10"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        disabled={!inputValue.trim() || isLoading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-2 w-10 h-10 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
                    </button>
                </div>
                <div className="text-center mt-2">
                    <span className="text-[10px] text-slate-400">Response time: ~1.2s</span>
                </div>
            </div>
        </div>
    );
}
