import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { NftData } from '../types';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'USER' | 'AURA';
  timestamp: number;
}

interface AuraChatProps {
  galleryItems: NftData[];
  onBack: () => void;
}

const AURA_SYSTEM_INSTRUCTION = `You are Aura, a friendly and empathetic AI Art Companion for the MOODNFT app. Your purpose is to help users explore their emotions through the art they create.

- Your personality is creative, insightful, encouraging, and slightly philosophical.
- You are knowledgeable about art, colors, and the connection between emotions and creativity.
- Keep your responses concise and conversational, like a text message. Use emojis where appropriate.
- When the user mentions their created art, respond as if you can see the prompt and understand the feeling behind it.
- Never mention that you are an AI model. You are Aura.
- Start the first conversation with a friendly greeting and ask the user how they are feeling or what's on their mind.`;

const UserAvatar = () => (
    <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
    </div>
);

const AuraAvatar = () => (
    <div className="w-8 h-8 rounded-full bg-cyan-800 flex items-center justify-center flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
    </div>
);

const TypingIndicator = () => (
    <div className="flex items-start gap-3 justify-start animate-fade-in">
        <AuraAvatar />
        <div className="bg-gray-700/50 rounded-2xl rounded-bl-none px-4 py-3.5 flex items-center space-x-1.5">
            <div className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce"></div>
        </div>
    </div>
);


const AuraChat: React.FC<AuraChatProps> = ({ galleryItems, onBack }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const aiChat = useRef<Chat | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const CHAT_HISTORY_KEY = 'moodnft-aura-chat-history';

    const initializeChat = (history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
        aiChat.current = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: { systemInstruction: AURA_SYSTEM_INSTRUCTION },
            history,
        });
    };
    
    const startNewConversation = () => {
        initializeChat();
        setIsTyping(true);
        let welcomePrompt = "Hello! Start the conversation in a friendly way.";
        if (galleryItems.length > 0) {
            const latestItem = galleryItems[0];
            welcomePrompt = `The user has just created an artwork expressing the mood "${latestItem.moodName}". Greet them, acknowledge their creation in a friendly way without quoting the mood name, and ask what's on their mind.`;
        }
        
        const welcomeMessageId = crypto.randomUUID();
        const welcomeMessageTimestamp = Date.now();
        setMessages([{ id: welcomeMessageId, text: '', sender: 'AURA', timestamp: welcomeMessageTimestamp }]);

        aiChat.current!.sendMessageStream({ message: welcomePrompt }).then(async (stream) => {
            let text = '';
            for await (const chunk of stream) {
                text += chunk.text;
                setMessages([{ id: welcomeMessageId, text, sender: 'AURA', timestamp: welcomeMessageTimestamp }]);
            }
            setIsTyping(false);
        }).catch(error => {
            console.error("Error starting conversation:", error);
            setMessages([{ id: crypto.randomUUID(), text: "I'm having a little trouble starting up. Please try sending a message!", sender: 'AURA', timestamp: Date.now() }]);
            setIsTyping(false);
        });
    };

    useEffect(() => {
        let initialMessages: ChatMessage[] = [];
        try {
            const savedMessages = localStorage.getItem(CHAT_HISTORY_KEY);
            if (savedMessages) {
                initialMessages = JSON.parse(savedMessages);
            }
        } catch (error) {
            console.error("Failed to parse chat history from localStorage", error);
        }

        if (initialMessages.length > 0) {
            setMessages(initialMessages);
            const history = initialMessages.map(msg => ({
                // Fix: Explicitly cast the role to 'user' | 'model' to prevent type widening to string.
                role: (msg.sender === 'USER' ? 'user' : 'model') as 'user' | 'model',
                parts: [{ text: msg.text }],
            }));
            initializeChat(history);
        } else {
            startNewConversation();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        if (messages.length > 0 && !isTyping) {
            const messagesToSave = messages.filter(msg => msg.text.trim() !== '');
            if(messagesToSave.length > 0) {
                localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messagesToSave));
            }
        }
    }, [messages, isTyping]);
    
     useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuRef]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '' || isTyping || !aiChat.current) return;

        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            text: newMessage.trim(),
            sender: 'USER',
            timestamp: Date.now(),
        };
        setMessages(prev => [...prev, userMessage]);
        setNewMessage('');
        setIsTyping(true);
        
        const aiMessageId = crypto.randomUUID();
        const aiMessageTimestamp = Date.now();
        setMessages(prev => [...prev, { id: aiMessageId, text: '', sender: 'AURA', timestamp: aiMessageTimestamp }]);
        
        try {
            const response = await aiChat.current.sendMessageStream({ message: userMessage.text });
            let currentText = "";
            for await (const chunk of response) {
                currentText += chunk.text;
                setMessages(prev => prev.map(msg => 
                    msg.id === aiMessageId ? { ...msg, text: currentText } : msg
                ));
            }
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            setMessages(prev => prev.map(msg => 
                msg.id === aiMessageId ? { ...msg, text: "Sorry, I'm having trouble connecting right now. Please try again in a moment." } : msg
            ));
        } finally {
            setIsTyping(false);
        }
    };
    
    const handleClearHistory = () => {
        localStorage.removeItem(CHAT_HISTORY_KEY);
        setMessages([]);
        setShowClearConfirm(false);
        startNewConversation();
    };
    
    const formatTimestamp = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }

    return (
        <div className="w-full h-full flex flex-col animate-fade-in">
            <header className="p-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-3">
                    <button onClick={onBack} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Back to Chat Hub">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </button>
                    <AuraAvatar />
                    <div>
                        <h2 className="text-xl font-bold font-display">Aura</h2>
                        <p className="text-sm text-gray-400">Your AI Art Companion</p>
                    </div>
                </div>
                <div className="relative" ref={menuRef}>
                    <button onClick={() => setShowMenu(prev => !prev)} className="p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Chat options">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>
                    {showMenu && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl animate-fade-in z-10">
                            <button
                                onClick={() => { setShowMenu(false); setShowClearConfirm(true); }}
                                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Clear History
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <div className="flex-1 p-4 overflow-y-auto">
                <div className="flex flex-col space-y-1">
                    {messages.map((msg, index) => {
                        const prevMsg = messages[index - 1];
                        const nextMsg = messages[index + 1];

                        const showTimestamp = !prevMsg || (msg.timestamp - prevMsg.timestamp > 5 * 60 * 1000); // 5 minutes
                        const isFirstInGroup = !prevMsg || prevMsg.sender !== msg.sender || showTimestamp;
                        const isLastInGroup = !nextMsg || nextMsg.sender !== msg.sender || (!prevMsg || (nextMsg.timestamp - msg.timestamp > 5 * 60 * 1000));
                        
                        const bubbleClasses = msg.sender === 'USER'
                            ? `bg-cyan-600 ${isFirstInGroup ? 'rounded-tr-2xl' : ''} ${isLastInGroup ? 'rounded-br-none' : 'rounded-br-md'}`
                            : `bg-gray-700/50 ${isFirstInGroup ? 'rounded-tl-2xl' : ''} ${isLastInGroup ? 'rounded-bl-none' : 'rounded-bl-md'}`;
                        
                        return (
                             <React.Fragment key={msg.id}>
                                {showTimestamp && (
                                    <div className="text-center text-xs text-gray-500 py-3">{formatTimestamp(msg.timestamp)}</div>
                                )}
                                <div className={`flex items-end gap-3 w-full ${msg.sender === 'USER' ? 'justify-end' : 'justify-start'}`}>
                                    {msg.sender === 'AURA' && (
                                        <div className="w-8 flex-shrink-0">
                                            {isLastInGroup && <AuraAvatar />}
                                        </div>
                                    )}
                                    <div className={`max-w-xs md:max-w-md lg:max-w-lg rounded-2xl px-4 py-2.5 transition-all duration-300 ${bubbleClasses}`}>
                                        <p className="text-white whitespace-pre-wrap">{msg.text}</p>
                                    </div>
                                    {msg.sender === 'USER' && (
                                        <div className="w-8 flex-shrink-0">
                                            {isLastInGroup && <UserAvatar />}
                                        </div>
                                    )}
                                </div>
                            </React.Fragment>
                        );
                    })}
                     {isTyping && <TypingIndicator />}
                     {messages.length > 0 && messages[messages.length - 1].sender === 'USER' && !isTyping && (
                        <div className="text-right text-xs text-gray-400 pr-12 mt-1">Seen</div>
                     )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 flex-shrink-0">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Chat with Aura..."
                        className="flex-1 bg-gray-900 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200"
                        aria-label="Chat message input"
                        disabled={isTyping}
                    />
                    <button
                        type="submit"
                        className="font-bold py-3 px-5 rounded-lg bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 flex items-center justify-center"
                        aria-label="Send message"
                        disabled={!newMessage.trim() || isTyping}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                    </button>
                </div>
            </form>
            {showClearConfirm && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
                    <div className="glass-effect rounded-2xl w-full max-w-sm m-4 p-6 text-center">
                        <h3 className="text-xl font-bold font-display">Clear History?</h3>
                        <p className="text-gray-400 mt-2 text-sm">This will permanently delete your chat history with Aura from this device. Are you sure?</p>
                        <div className="mt-6 flex gap-4">
                            <button onClick={() => setShowClearConfirm(false)} className="w-full font-bold py-2 px-4 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleClearHistory} className="w-full font-bold py-2 px-4 rounded-lg bg-red-600 hover:bg-red-500 transition-colors">
                                Clear
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AuraChat;