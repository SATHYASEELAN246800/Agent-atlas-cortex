import React, { useState } from 'react';
import { X, Code, ArrowRight } from 'lucide-react';
import type { SkillItemFull, SkillCategory } from '../../types/skillsLibrary';

interface VisualSkillBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveCreatedSkill: (skill: SkillItemFull) => void;
}

export const VisualSkillBuilderModal: React.FC<VisualSkillBuilderModalProps> = ({
  isOpen,
  onClose,
  onSaveCreatedSkill,
}) => {
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Coding');
  const [description, setDescription] = useState('');
  const [systemInstructions, setSystemInstructions] = useState('');
  const [selectedTools, setSelectedTools] = useState<string[]>(['Filesystem Read', 'Local LLM Router']);

  if (!isOpen) return null;

  const handleBuildSkill = () => {
    if (!skillName.trim()) return;

    const newSkill: SkillItemFull = {
      id: `custom-skill-${Date.now()}`,
      name: skillName.trim(),
      description: description.trim() || 'Custom user-built autonomous AI agent skill.',
      category,
      version: 'v1.0.0',
      author: 'User (Visual Builder)',
      source: 'Local',
      rating: 5.0,
      runsCount: 1,
      securityScore: 96,
      securityStatus: 'VERIFIED',
      permissions: {
        filesystem: { read: true, write: true, delete: false },
        network: { http: true, externalApi: false },
        terminal: { execute: false },
        browser: { access: false },
        secrets: { read: false },
      },
      models: ['Gemini', 'Ollama'],
      recommendedModel: 'Ollama (qwen2.5:7b)',
      hardware: { cpu: '4-core', ram: '8GB', vram: '4GB', isHeavy: false },
      isInstalled: true,
      isEnabled: true,
      isVerified: true,
      tags: ['Custom', 'VisualBuilder', category],
      systemInstructions,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };

    onSaveCreatedSkill(newSkill);
    onClose();
  };

  const availableTools = [
    'Filesystem Read',
    'Filesystem Write',
    'Local LLM Router',
    'Qwen2.5-VL Vision',
    'Python Execution Sandbox',
    'Web HTTP Fetcher',
    'MCP SQLite Database',
    'Vector Memory Lookup',
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-card max-w-3xl w-full p-6 border-purple-500/40 bg-[#070918] space-y-5 text-left font-mono max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              VISUAL SKILL BUILDER &amp; WORKFLOW CONSTRUCTOR
            </h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Flow Canvas Preview */}
        <div className="p-4 rounded-xl bg-black border border-purple-500/30 space-y-3">
          <div className="text-[10px] text-gray-500 uppercase font-bold flex items-center justify-between">
            <span>Visual Node Execution Flow</span>
            <span className="text-cyan-400">Node-Based Pipeline</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 py-4 text-xs">
            <div className="px-3 py-2 rounded-xl bg-purple-950 border border-purple-500/50 text-purple-300 font-bold">
              1. Input Prompt
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <div className="px-3 py-2 rounded-xl bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-bold">
              2. Intent Classifier
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <div className="px-3 py-2 rounded-xl bg-blue-950 border border-blue-500/50 text-blue-300 font-bold">
              3. LLM Router (Ollama/Gemini)
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <div className="px-3 py-2 rounded-xl bg-emerald-950 border border-emerald-500/50 text-emerald-300 font-bold">
              4. Tool Execution
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
            <div className="px-3 py-2 rounded-xl bg-pink-950 border border-pink-500/50 text-pink-300 font-bold">
              5. Final Output
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <label className="text-gray-400 font-bold uppercase text-[10px]">Skill Name</label>
            <input
              type="text"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              placeholder="e.g. Autonomous Invoice Parser"
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1">
            <label className="text-gray-400 font-bold uppercase text-[10px]">Skill Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
              className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400"
            >
              <option value="Coding">Coding</option>
              <option value="Research">Research</option>
              <option value="Documents">Documents</option>
              <option value="Vision">Vision</option>
              <option value="Automation">Automation</option>
              <option value="RAG">RAG &amp; Memory</option>
            </select>
          </div>
        </div>

        <div className="space-y-1 text-xs">
          <label className="text-gray-400 font-bold uppercase text-[10px]">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief summary of what this skill enables for autonomous agents..."
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400"
          />
        </div>

        <div className="space-y-1 text-xs">
          <label className="text-gray-400 font-bold uppercase text-[10px]">System Prompt Instructions</label>
          <textarea
            value={systemInstructions}
            onChange={(e) => setSystemInstructions(e.target.value)}
            rows={3}
            placeholder="Specify precise rules, constraints, and system prompts..."
            className="w-full p-3 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none focus:border-cyan-400"
          />
        </div>

        {/* Tools Selection */}
        <div className="space-y-2 text-xs">
          <label className="text-gray-400 font-bold uppercase text-[10px]">Attach Tools &amp; Integrations</label>
          <div className="flex flex-wrap gap-2">
            {availableTools.map((t) => {
              const isSelected = selectedTools.includes(t);
              return (
                <button
                  key={t}
                  onClick={() =>
                    setSelectedTools((prev) =>
                      isSelected ? prev.filter((item) => item !== t) : [...prev, t]
                    )
                  }
                  className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all ${
                    isSelected
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-400'
                      : 'bg-gray-950 text-gray-400 border-gray-800'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-900 text-gray-400 font-bold text-xs">
            Cancel
          </button>
          <button
            onClick={handleBuildSkill}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-extrabold text-xs shadow-lg hover:scale-105 transition-transform"
          >
            COMPILE &amp; REGISTER SKILL
          </button>
        </div>
      </div>
    </div>
  );
};
