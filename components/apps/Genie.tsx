import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, User, Cpu } from 'lucide-react';
import { createChatSession, sendMessage } from '../../services/geminiService';
import { Chat } from "@google/genai";
import { USER_DATA } from '../../config';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Genie: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hi, I'm Genie! I can tell you all about ${USER_DATA.name}'s work, skills, and experience. What would you like to know?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const session = createChatSession();
    setChatSession(session);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const responseText = await sendMessage(chatSession, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white">
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-black/20 backdrop-blur-sm">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Sparkles className="text-white" size={20} />
        </div>
        <div>
          <h3 className="font-bold text-lg">Genie AI</h3>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs text-white/60">Powered by Gemini 3 Flash</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
             {msg.role === 'model' && (
               <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shrink-0 mt-1">
                 <Sparkles size={14} />
               </div>
             )}
             <div className={`p-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
               msg.role === 'user' 
                 ? 'bg-white text-black rounded-tr-none' 
                 : 'bg-white/10 border border-white/10 rounded-tl-none'
             }`}>
               {msg.text}
             </div>
             {msg.role === 'user' && (
               <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-1">
                 <User size={14} className="text-gray-600" />
               </div>
             )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shrink-0">
                 <Cpu size={14} className="animate-spin" />
             </div>
             <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
               <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce"></span>
               <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce delay-100"></span>
               <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce delay-200"></span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-black/20 border-t border-white/10">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 pr-12 text-sm focus:outline-none focus:bg-white/10 focus:border-white/20 transition-all placeholder:text-white/30"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500 hover:bg-blue-400 disabled:bg-gray-600 rounded-full flex items-center justify-center transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
        <p className="text-[10px] text-center mt-2 text-white/30">
          AI responses may vary.
        </p>
      </div>
    </div>
  );
};

export default Genie;
