import React from 'react';
import { X, Cpu } from 'lucide-react';
import type { MCPServerItem } from '../../types/skillsLibrary';

interface MCPRegistryModalProps {
  isOpen: boolean;
  onClose: () => void;
  servers: MCPServerItem[];
}

export const MCPRegistryModal: React.FC<MCPRegistryModalProps> = ({ isOpen, onClose, servers }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-2xl w-full p-6 border-purple-500/40 bg-[#070918] space-y-4 text-left font-mono">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              MCP SERVER &amp; TOOL REGISTRY
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-300">
          Connected Model Context Protocol (MCP) servers exposing local tools, resources, and system bindings to Agent Atlas Cortex skills.
        </p>

        <div className="space-y-3">
          {servers.map((srv) => (
            <div key={srv.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <h4 className="text-xs font-bold text-white">{srv.name}</h4>
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[9px]">
                    {srv.transport}
                  </span>
                </div>
                <span className="text-[10px] text-gray-500">Last used: {srv.lastUsed}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {srv.tools.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-black border border-gray-800 text-[10px] text-cyan-300">
                    tool: {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 text-right">
          <button onClick={onClose} className="px-5 py-2 rounded-xl bg-gray-900 text-white font-bold text-xs">
            Close MCP Registry
          </button>
        </div>
      </div>
    </div>
  );
};
