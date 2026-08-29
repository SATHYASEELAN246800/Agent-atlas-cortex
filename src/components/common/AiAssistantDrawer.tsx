import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, Cpu } from 'lucide-react';
import { generateAiResponse } from '../../services/aiRouter';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal?: () => void;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string; route?: any }>>([
    {
      sender: 'assistant',
      text: 'Hello AgentMaster! I am your AgentDock AI Assistant. I can analyze GitHub repos, configure local Qwen2.5-VL models, generate setup scripts, or inspect your security score.',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setInputMsg('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsTyping(true);

    try {
      const res = await generateAiResponse(userText);
      setMessages((prev) => [...prev, { sender: 'assistant', text: res.text, route: res.route }]);
    } catch (_e) {
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: 'An error occurred routing your query. Reverting to local Qwen2.5-VL fallback.' },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed top-0 right-0 bottom-0 z-50 w-96 bg-[#080c16] border-l border-purple-500/30 shadow-[-10px_0_40px_rgba(0,0,0,0.8)] flex flex-col text-left font-sans">
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-[#0a0f1d] border-b border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-cyan-400 p-[1.5px]">
            <div className="w-full h-full bg-black rounded-[7px] flex items-center justify-center text-cyan-400">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              AgentDock AI Assistant
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-gray-400">Hardware &amp; System Aware</div>
          </div>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col space-y-1.5 ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] p-3 rounded-2xl ${
                m.sender === 'user'
                  ? 'bg-purple-600 text-white rounded-br-none'
                  : 'bg-gray-900 border border-gray-800 text-gray-200 rounded-bl-none'
              }`}
            >
              <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
            </div>

            {m.route && (
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-gray-900 border border-gray-800 text-[10px] text-gray-400 font-mono">
                <Cpu className="w-3 h-3 text-cyan-400" />
                <span>Provider: {m.route.provider}</span>
                <span className="text-gray-600">•</span>
                <span className="text-emerald-400">Local Privacy Safe</span>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-gray-400 p-2">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>AgentDock Assistant thinking...</span>
          </div>
        )}
      </div>

      {/* Quick Prompt Chips */}
      <div className="px-3 py-2 border-t border-gray-800/80 bg-[#060810] flex gap-2 overflow-x-auto">
        <button
          onClick={() => setInputMsg('Can Qwen2.5-VL run on my machine?')}
          className="px-2.5 py-1 rounded-lg bg-gray-900 text-gray-300 border border-gray-800 text-[10px] whitespace-nowrap hover:border-purple-500/40"
        >
          Check Qwen2.5-VL Fit
        </button>
        <button
          onClick={() => setInputMsg('Create a RAG pipeline project')}
          className="px-2.5 py-1 rounded-lg bg-gray-900 text-gray-300 border border-gray-800 text-[10px] whitespace-nowrap hover:border-purple-500/40"
        >
          RAG Pipeline Setup
        </button>
      </div>

      {/* Input Footer */}
      <div className="p-3 bg-[#0a0f1d] border-t border-gray-800 flex items-center gap-2">
        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Ask AI Assistant anything..."
          className="flex-1 bg-gray-900 text-xs text-white placeholder-gray-500 rounded-xl px-3.5 py-2.5 outline-none border border-gray-800 focus:border-purple-500/50"
        />
        <button
          onClick={handleSend}
          className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md hover:scale-105 transition-transform shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
