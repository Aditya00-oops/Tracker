import React, { useState, useRef, useEffect } from 'react';
import { createChatSession } from '../services/geminiService';
import { GenerateContentResponse } from '@google/genai';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to the Lumina workspace. I am your cognitive architect. How shall we optimize your mental state today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = createChatSession();
    }
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: userMessage });
      
      let assistantText = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        const c = chunk as GenerateContentResponse;
        const textChunk = c.text;
        if (textChunk) {
          assistantText += textChunk;
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = assistantText;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'I encountered a signal disruption in the Lumina network. Please restate your request.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-250px)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar"
      >
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}
          >
            <div className={`
              max-w-[85%] px-7 py-5 rounded-[2.5rem] text-sm leading-relaxed shadow-sm transition-all
              ${msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white dark:bg-white/5 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-white/5 backdrop-blur-sm'
              }
            `}>
              <div className="whitespace-pre-wrap font-medium">
                {msg.text || (isLoading && idx === messages.length - 1 ? '...' : '')}
              </div>
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1].text === '' && (
          <div className="flex justify-start">
             <div className="bg-white dark:bg-white/5 px-7 py-5 rounded-[2.5rem] rounded-tl-none border border-slate-100 dark:border-white/5">
                <div className="flex space-x-2">
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-8 bg-transparent">
        <div className="relative flex items-center group">
          <input 
            type="text"
            placeholder="Query Lumina Intelligence..."
            value={input}
            onChange={e => setInput(e.target.value)}
            disabled={isLoading}
            className="w-full pl-8 pr-16 py-6 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-[2.5rem] text-sm font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 shadow-soft"
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-4 p-4 bg-indigo-600 text-white rounded-[1.5rem] hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:grayscale shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <svg className="w-6 h-6 rotate-90" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
        <p className="mt-4 text-[9px] text-center font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.4em]">
          Ethereal Intelligence • Gemini 3 Pro
        </p>
      </form>
    </div>
  );
};

export default AIChat;