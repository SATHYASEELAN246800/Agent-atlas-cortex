import React, { useState } from 'react';
import { Database, Sparkles, Cpu, HardDrive } from 'lucide-react';

export const ProjectRagMemoryView: React.FC = () => {
  const [chunkSize, setChunkSize] = useState(512);
  const [overlap, setOverlap] = useState(64);
  const [isIndexing, setIsIndexing] = useState(false);
  const [indexedCount, setIndexedCount] = useState(245);

  const handleIndexDocuments = () => {
    setIsIndexing(true);
    setTimeout(() => {
      setIndexedCount((prev) => prev + 35);
      setIsIndexing(false);
    }, 900);
  };

  return (
    <div className="space-y-6 text-left pb-12">
      {/* RAG Header */}
      <div className="glass-card p-6 border-purple-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-400" /> VISUAL RAG PIPELINE &amp; MEMORY ENGINE
            </h1>
            <p className="text-xs text-gray-400">
              Configure document parsers, chunking strategies, local ChromaDB embeddings, and inspect project memory stores.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
            LOCAL CHROMADB ACTIVE
          </span>
        </div>

        {/* Visual RAG Flow Diagram */}
        <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="p-2.5 rounded bg-gray-900 border border-purple-500/30 text-purple-300">DOCUMENTS</div>
          <span className="text-cyan-400">&rarr;</span>
          <div className="p-2.5 rounded bg-gray-900 border border-cyan-500/30 text-cyan-300">PARSER</div>
          <span className="text-cyan-400">&rarr;</span>
          <div className="p-2.5 rounded bg-gray-900 border border-emerald-500/30 text-emerald-300">CHUNKING ({chunkSize} tokens)</div>
          <span className="text-cyan-400">&rarr;</span>
          <div className="p-2.5 rounded bg-gray-900 border border-amber-500/30 text-amber-300">EMBEDDINGS</div>
          <span className="text-cyan-400">&rarr;</span>
          <div className="p-2.5 rounded bg-gray-900 border border-pink-500/30 text-pink-300">VECTOR STORE</div>
        </div>
      </div>

      {/* RAG Controls & Memory Inspector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vector Store Configuration */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 text-cyan-400" /> Vector Index Settings
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-[10px] text-gray-400 font-mono">Chunk Size (tokens)</label>
              <input
                type="range"
                min="128"
                max="2048"
                step="64"
                value={chunkSize}
                onChange={(e) => setChunkSize(Number(e.target.value))}
                className="w-full mt-1 accent-purple-500"
              />
              <span className="text-cyan-400 font-mono font-bold">{chunkSize} tokens</span>
            </div>

            <div>
              <label className="text-[10px] text-gray-400 font-mono">Chunk Overlap</label>
              <input
                type="range"
                min="0"
                max="256"
                step="16"
                value={overlap}
                onChange={(e) => setOverlap(Number(e.target.value))}
                className="w-full mt-1 accent-cyan-500"
              />
              <span className="text-purple-300 font-mono font-bold">{overlap} tokens</span>
            </div>

            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-gray-400">
                <span>Vector Database:</span>
                <span className="text-emerald-400 font-bold">ChromaDB (Embedded)</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Indexed Chunks:</span>
                <span className="text-cyan-400 font-bold">{indexedCount} documents</span>
              </div>
            </div>

            <button
              onClick={handleIndexDocuments}
              disabled={isIndexing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs shadow-md hover:scale-105 transition-transform flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" /> {isIndexing ? 'Indexing Docs...' : 'Re-Index Project Knowledge'}
            </button>
          </div>
        </div>

        {/* Project Memory Inspector */}
        <div className="glass-card p-5 space-y-4 border-purple-500/20">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-purple-400" /> Project Memory Inspector
          </h3>

          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
              <div className="flex justify-between text-purple-300 font-bold">
                <span>[Semantic Memory] Chunking Strategy</span>
                <span className="text-[10px] text-gray-500">Confidence: 96%</span>
              </div>
              <p className="text-[11px] text-gray-400">Optimal chunk_size=512, overlap=64 configured for Python technical docs.</p>
            </div>

            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1">
              <div className="flex justify-between text-cyan-300 font-bold">
                <span>[Project Memory] AST Tree-Sitter</span>
                <span className="text-[10px] text-gray-500">Confidence: 94%</span>
              </div>
              <p className="text-[11px] text-gray-400">Tree-sitter parser bound to Python 3.11 AST module resolution.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
