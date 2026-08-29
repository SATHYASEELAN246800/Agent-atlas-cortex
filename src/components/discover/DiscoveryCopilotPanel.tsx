import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, Cpu } from 'lucide-react';
import type { DiscoverResource } from '../../types/discover';
import { askDiscoveryCopilot } from '../../services/aiDiscoveryEngine';
import { detectExtendedHardware } from '../../services/hardwareEngine';

interface DiscoveryCopilotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedResource: DiscoverResource | null;
}

export const DiscoveryCopilotPanel: React.FC<DiscoveryCopilotPanelProps> = ({
  isOpen,
  onClose,
  selectedResource,
}) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Greetings! I am Discovery Copilot. Ask me to find local RAG agents, vision models, or check hardware fit for any open-source AI project.',
    },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  if (!isOpen) return null;

  const hw = detectExtendedHardware();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || isThinking) return;

    const userText = inputMsg;
    setInputMsg('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsThinking(true);

    const res = await askDiscoveryCopilot(userText, selectedResource);
    setIsThinking(false);

    setMessages((prev) => [...prev, { sender: 'ai', text: res.text }]);
  };

  return (
    <aside className="w-80 border-l border-gray-800/80 bg-[#060812]/95 flex flex-col justify-between h-full select-none z-20 text-left">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 bg-[#090c1a] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-500 to-cyan-400 p-[1px] shadow-sm">
            <div className="w-full h-full bg-black rounded-[6px] flex items-center justify-center text-cyan-400 font-bold">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-black text-white flex items-center gap-1">
              Discovery Copilot <Sparkles className="w-3 h-3 text-cyan-400" />
            </div>
            <div className="text-[9px] text-gray-400">Senior AI Developer Assistant</div>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-lg bg-gray-900 text-gray-400 hover:text-white border border-gray-800">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hardware Snapshot Quick Badge */}
      <div className="p-3 border-b border-gray-800/60 bg-gray-950/60 text-[11px] space-y-1">
        <div className="flex items-center justify-between text-gray-400 font-bold">
          <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-cyan-400" /> My Machine</span>
          <span className="text-emerald-400">{hw.totalRamGB}GB RAM</span>
        </div>
        <div className="text-[10px] text-gray-400 font-mono truncate">{hw.gpuName} ({hw.vramGB}GB VRAM)</div>
      </div>

      {/* Conversation Stream */}
      <div className="p-3 overflow-y-auto flex-1 space-y-3 font-sans text-xs">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl border leading-relaxed ${
              m.sender === 'user'
                ? 'bg-purple-950/60 border-purple-500/40 text-purple-100 ml-4'
                : 'bg-gray-950/80 border-gray-800 text-gray-200 mr-2'
            }`}
          >
            {m.text}
          </div>
        ))}
        {isThinking && (
          <div className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-cyan-400 text-xs font-mono animate-pulse flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 animate-spin" /> Copilot is evaluating metadata &amp; hardware specs...
          </div>
        )}
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-gray-800 bg-[#070914] space-y-2">
        <div className="relative">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Ask Copilot about any resource..."
            className="w-full pl-3 pr-8 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-500 outline-none focus:border-purple-500/50"
          />
          <button type="submit" className="absolute right-2 top-2 text-cyan-400 hover:text-white">
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </aside>
  );
};
