import React, { useState, useEffect } from 'react';
import { Sparkles, MessageSquare, Send, X, Bot, User, Mic } from 'lucide-react';

export const AIShoppingAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: "Hello! I'm Aegis AI Concierge 🛡️. Looking for a birthday, anniversary, or corporate gift? Ask me for recommendations or custom card notes!"
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputMsg.trim()) return;

    const userMessage = { role: 'user' as const, content: inputMsg };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputMsg('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages
        })
      });
      const data = await res.json();
      if (data.reply) {
        setMessages([...updatedMessages, { role: 'assistant', content: data.reply }]);
      }
    } catch (err) {
      console.error("AI Assistant error:", err);
      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          content: "I recommend exploring our 3D Illuminated Crystal Cube or Royal Gold Chronograph Watch Set for an unforgettable memory!"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 md:bottom-6 right-6 z-40 bg-slate-950 text-amber-400 p-3.5 sm:p-4 rounded-full shadow-2xl border-2 border-amber-500/40 hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group"
          title="Open Aegis AI Gift Concierge"
        >
          <Bot className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          <span className="hidden md:inline font-bold text-xs pr-1">Aegis AI Assistant</span>
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
        </button>
      )}

      {/* Concierge Chat Drawer */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 left-0 md:bottom-6 md:right-6 md:left-auto z-50 w-full max-w-full md:max-w-md bg-slate-950 text-white rounded-t-3xl md:rounded-3xl shadow-2xl border border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white font-serif">Aegis AI Gift Concierge</h3>
                <span className="text-[10px] text-emerald-400 font-medium">● Online • Powered by Gemini 3.6</span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="p-4 flex-1 overflow-y-auto max-h-[380px] space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-[10px] shrink-0 border border-amber-500/30">
                    AI
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] whitespace-pre-line leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-slate-900 border border-slate-800 text-slate-200'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-2 items-center text-slate-400 text-xs italic">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-400" />
                <span>Aegis AI is crafting response...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 bg-slate-900/60 border-t border-slate-800 flex gap-2 overflow-x-auto scrollbar-none text-[11px]">
            <button
              onClick={() => setInputMsg("Gifts for 10th Anniversary under ₹3000")}
              className="px-2.5 py-1 rounded-full bg-slate-800 text-amber-300 border border-slate-700 whitespace-nowrap hover:bg-slate-700"
            >
              💍 10th Anniversary Gifts
            </button>
            <button
              onClick={() => setInputMsg("Write a poetic card note for my wife's birthday")}
              className="px-2.5 py-1 rounded-full bg-slate-800 text-amber-300 border border-slate-700 whitespace-nowrap hover:bg-slate-700"
            >
              ✍️ Write Card Note
            </button>
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask for gift ideas or card notes..."
              className="flex-1 bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading}
              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
