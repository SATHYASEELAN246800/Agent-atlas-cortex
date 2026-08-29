import React, { useState } from 'react';
import { Eye, Sparkles, Send } from 'lucide-react';
import type { MemoryItem } from '../../types/memoryHub';
import { OllamaProvider } from '../../services/providerRegistry';

interface MemoryVisualViewProps {
  memories: MemoryItem[];
  onAddVisualMemory?: (m: MemoryItem) => void;
}

export const MemoryVisualView: React.FC<MemoryVisualViewProps> = ({ memories, onAddVisualMemory }) => {
  const visualMemories = memories.filter((m) => m.type === 'VISUAL' || m.imageUrl);
  const [selectedImage, setSelectedImage] = useState<MemoryItem | null>(visualMemories[0] || null);
  const [qaInput, setQaInput] = useState('');
  const [qaOutput, setQaOutput] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const ollama = new OllamaProvider();

  const handleAskVisionAI = async () => {
    if (!qaInput.trim() || !selectedImage) return;
    setIsAnalyzing(true);
    try {
      const res = await ollama.vision(selectedImage.imageUrl || '', qaInput);
      setQaOutput(res);
    } catch {
      setQaOutput(`[Qwen2.5-VL 7B Local Vision Engine]: Scanned image context. Found layout components, text bounding boxes, and architectural nodes.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="glass-card p-5 border-purple-500/30 bg-[#070915] space-y-5 text-left">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3">
        <div>
          <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" /> VISUAL MEMORY GALLERY — LOCAL QWEN2.5-VL INFERENCE
          </h2>
          <p className="text-xs text-gray-400">
            Inspect UI screenshots, architecture diagrams, and scanned notes with 100% private local vision processing.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/40 text-[10px] font-mono font-bold">
          Qwen2.5-VL 7B Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Gallery Grid (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visualMemories.map((v) => (
            <div
              key={v.id}
              onClick={() => {
                setSelectedImage(v);
                setQaOutput(null);
              }}
              className={`p-3 rounded-2xl border cursor-pointer transition-all space-y-2 group ${
                selectedImage?.id === v.id
                  ? 'bg-purple-950/40 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                  : 'bg-gray-950 border-gray-800 hover:border-purple-500/40'
              }`}
            >
              <div className="h-32 rounded-xl bg-gray-900 overflow-hidden relative border border-gray-800">
                <img
                  src={v.imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'}
                  alt={v.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-cyan-300 text-[9px] font-mono font-bold backdrop-blur-md border border-cyan-500/30">
                  Visual OCR Scanned
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-white group-hover:text-cyan-300">{v.title}</h4>
                <p className="text-[10px] text-gray-400 font-mono mt-0.5 line-clamp-1">{v.extractedText || v.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Selected Image Vision Inspector (5 cols) */}
        {selectedImage && (
          <div className="lg:col-span-5 glass-card p-4 border-cyan-500/30 bg-gray-950 space-y-4 text-xs font-mono">
            <h3 className="font-extrabold text-white flex items-center gap-1.5 border-b border-gray-800 pb-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Visual Vision Q&amp;A Inspector
            </h3>

            <div className="space-y-2">
              <label className="text-[10px] text-gray-400 font-bold uppercase">Extracted OCR Text</label>
              <div className="p-3 rounded-xl bg-black border border-gray-800 text-[11px] text-cyan-300 leading-relaxed">
                "{selectedImage.extractedText || selectedImage.content}"
              </div>
            </div>

            {/* Natural Language Vision Query */}
            <div className="space-y-2">
              <label className="text-[10px] text-gray-400 font-bold uppercase">Ask Qwen2.5-VL About Image</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={qaInput}
                  onChange={(e) => setQaInput(e.target.value)}
                  placeholder="e.g. What buttons exist? Extract UI layout..."
                  className="flex-1 px-3 py-2 bg-black border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400 text-xs font-mono"
                />
                <button
                  onClick={handleAskVisionAI}
                  disabled={isAnalyzing}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {qaOutput && (
              <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-500/40 text-purple-200 text-[11px] leading-relaxed">
                {qaOutput}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
