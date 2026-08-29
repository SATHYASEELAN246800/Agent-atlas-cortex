import React, { useState } from 'react';
import { Upload, Download, X, FileText, Code } from 'lucide-react';
import type { MemoryItem } from '../../types/memoryHub';

interface MemoryImportExportModalProps {
  isOpen: boolean;
  mode: 'IMPORT' | 'EXPORT';
  onClose: () => void;
  memories: MemoryItem[];
  onImportMemories: (imported: MemoryItem[]) => void;
}

export const MemoryImportExportModal: React.FC<MemoryImportExportModalProps> = ({
  isOpen,
  mode,
  onClose,
  memories,
  onImportMemories,
}) => {
  const [rawText, setRawText] = useState('');
  const [importFormat, setImportFormat] = useState<'JSON' | 'MARKDOWN'>('JSON');

  if (!isOpen) return null;

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(memories, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `agent_atlas_memory_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportMarkdown = () => {
    const mdContent = memories
      .map(
        (m) =>
          `# ${m.title}\n**Type:** ${m.type} | **Confidence:** ${(m.confidence * 100).toFixed(0)}%\n**Source:** ${m.source}\n\n${m.content}\n\n---\n`
      )
      .join('\n');

    const dataStr = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(mdContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `agent_atlas_memory_export_${Date.now()}.md`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleProcessImport = () => {
    if (!rawText.trim()) return;
    try {
      if (importFormat === 'JSON') {
        const parsed = JSON.parse(rawText);
        if (Array.isArray(parsed)) {
          onImportMemories(parsed);
          onClose();
        }
      } else {
        // Simple Markdown parsing
        const item: MemoryItem = {
          id: `mem-${Date.now()}`,
          title: 'Imported Markdown Memory Record',
          content: rawText,
          type: 'DOCUMENT',
          importance: 'MEDIUM',
          confidence: 0.95,
          confidenceLabel: 'HIGH',
          isInferred: false,
          source: 'Imported File',
          sourceType: 'Imported',
          tags: ['Imported', 'Markdown'],
          entities: [],
          relationships: [],
          createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          lastAccessedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          status: 'ACTIVE',
          pinned: false,
        };
        onImportMemories([item]);
        onClose();
      }
    } catch {
      alert('Invalid JSON format. Please verify syntax.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-xl w-full p-6 border-purple-500/40 space-y-4 text-left bg-[#070915]">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            {mode === 'EXPORT' ? <Download className="w-5 h-5 text-purple-400" /> : <Upload className="w-5 h-5 text-cyan-400" />}
            <h3 className="text-sm font-black text-white uppercase tracking-wider font-mono">
              {mode === 'EXPORT' ? 'EXPORT MEMORY BANK' : 'IMPORT MEMORY ARCHIVE'}
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode === 'EXPORT' ? (
          <div className="space-y-4 font-mono text-xs">
            <p className="text-gray-300">
              Export all {memories.length} long-term memories, vector embedding states, and procedural steps for external backup or migration.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleExportJSON}
                className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-purple-400 text-left space-y-2 group transition-all"
              >
                <Code className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <div className="font-bold text-white">Full JSON Archive</div>
                <div className="text-[10px] text-gray-500">Includes complete metadata &amp; vectors</div>
              </button>

              <button
                onClick={handleExportMarkdown}
                className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-cyan-400 text-left space-y-2 group transition-all"
              >
                <FileText className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div className="font-bold text-white">Markdown Document</div>
                <div className="text-[10px] text-gray-500">Human-readable memory notes</div>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-gray-400">
              <span>Select Format:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setImportFormat('JSON')}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                    importFormat === 'JSON' ? 'bg-purple-600 text-white' : 'bg-gray-950 text-gray-400'
                  }`}
                >
                  JSON
                </button>
                <button
                  onClick={() => setImportFormat('MARKDOWN')}
                  className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                    importFormat === 'MARKDOWN' ? 'bg-cyan-600 text-white' : 'bg-gray-950 text-gray-400'
                  }`}
                >
                  Markdown
                </button>
              </div>
            </div>

            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder={importFormat === 'JSON' ? 'Paste memory JSON array here...' : 'Paste Markdown content here...'}
              rows={8}
              className="w-full p-3 bg-black border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400 font-mono text-xs"
            />

            <button
              onClick={handleProcessImport}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs"
            >
              Validate &amp; Import Memory Records
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
