import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToGuru } from '../services/geminiService';
import { Send, Sparkles, User, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

const SUGGESTIONS = [
  "Explain Karma in simple terms",
  "What is the significance of Om?",
  "Tell me a story from the Ramayana",
  "Who is Shiva?"
];

export const GuruChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Namaste. I am DharmaGuru. I can help you explore the Bhagavad Gita, Vedas, Chalisas, or explain the forms of the Divine. What is on your mind today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = inputValue) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGuru(userMsg.text);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I apologize, but I am having trouble connecting to the source. Please try again.",
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-4xl mx-auto p-4 h-[calc(100vh-6rem)] flex flex-col"
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col flex-grow border border-orange-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-5 flex items-center shadow-md relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4 backdrop-blur-sm border border-white/30 z-10">
             <Sparkles className="text-white" size={24} />
          </div>
          <div className="z-10">
            <h2 className="text-white font-bold font-serif text-xl tracking-wide">DharmaGuru AI</h2>
            <p className="text-orange-100 text-sm">Always here to guide you</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/shattered-island.png')]">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id}
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex max-w-[85%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center mx-2 mt-1 shadow-sm ${
                    msg.role === 'user' ? 'bg-stone-800' : 'bg-gradient-to-br from-orange-400 to-amber-500'
                  }`}>
                    {msg.role === 'user' ? <User size={18} className="text-white"/> : <Sparkles size={18} className="text-white"/>}
                  </div>
                  
                  <div
                    className={`p-5 rounded-3xl shadow-sm text-sm md:text-base leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-stone-800 text-white rounded-tr-none'
                        : 'bg-white text-stone-800 border border-orange-100 rounded-tl-none'
                    } ${msg.isError ? 'border-red-500 text-red-600' : ''}`}
                  >
                    <div className={`prose ${msg.role === 'user' ? 'prose-invert' : 'prose-orange'} max-w-none`}>
                      <Markdown>{msg.text}</Markdown>
                    </div>
                    <div className={`text-[10px] mt-3 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex w-full justify-start"
            >
               <div className="flex items-center space-x-3 bg-white px-5 py-4 rounded-3xl rounded-tl-none border border-orange-100 ml-14 shadow-sm">
                  <Loader2 className="animate-spin text-orange-500" size={18} />
                  <span className="text-stone-500 text-sm italic font-serif">Meditating on your question...</span>
               </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-stone-50 border-t border-stone-200">
          {messages.length === 1 && !isLoading && (
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTIONS.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  className="px-4 py-2 bg-white border border-orange-200 text-orange-700 rounded-full text-xs font-medium hover:bg-orange-50 hover:border-orange-300 transition-colors shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about Dharma, scriptures, or spiritual advice..."
              className="w-full bg-white text-stone-800 rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm border border-stone-200"
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-2 p-3 bg-orange-600 text-white rounded-full hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md transform hover:scale-105 active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-center text-[11px] text-stone-400 mt-3 font-medium tracking-wide">
            DharmaGuru AI can make mistakes. Verify important spiritual information.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
