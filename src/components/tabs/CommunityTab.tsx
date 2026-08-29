import React, { useState } from 'react';
import {
  Users,
  Search,
  MessageSquare,
  ThumbsUp,
  CheckCircle2,
  Sparkles,
  PlusCircle,
  X,
  Send,
  HelpCircle,
  Cpu,
  Layers
} from 'lucide-react';
import {
  getCommunityPosts,
  createCommunityPost,
  type CommunityPost
} from '../../services/platformService';
import { generateAiResponse } from '../../services/aiRouter';

export const CommunityTab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [posts, setPosts] = useState<CommunityPost[]>(() => getCommunityPosts());
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(posts[0] || null);

  // Ask AI Assistant State
  const [askAiQuestion, setAskAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // New Post Modal State
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Local AI');
  const [newContent, setNewContent] = useState('');

  // Reply Input State
  const [replyInput, setReplyInput] = useState('');

  const handleFilter = (cat: string, query: string) => {
    setSelectedCategory(cat);
    setSearchQuery(query);
    setPosts(getCommunityPosts(cat, query));
  };

  const handleAskAi = async () => {
    if (!askAiQuestion.trim()) return;
    setIsAiThinking(true);
    setAiAnswer(null);
    try {
      const res = await generateAiResponse(`You are Atlas AI Community Assistant. Answer this technical user question in detail: "${askAiQuestion}".`);
      setAiAnswer(res.text);
    } catch (err: any) {
      setAiAnswer(`Error generating response: ${err.message}`);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleCreatePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const post = createCommunityPost({
      title: newTitle,
      author: 'You (AtlasUser)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
      category: newCategory,
      tags: [newCategory, 'AtlasCortex'],
      content: newContent,
      environmentInfo: {
        os: 'Windows 11 Home',
        atlasVersion: 'v1.4.0',
        ollamaVersion: 'v0.3.12',
        model: 'qwen2.5vl:7b-q4_K_M'
      }
    });
    setPosts([post, ...posts]);
    setNewTitle('');
    setNewContent('');
    setIsNewPostOpen(false);
    setSelectedPost(post);
  };

  const handleAddReply = () => {
    if (!selectedPost || !replyInput.trim()) return;
    const newRep = {
      id: `rep-${Date.now()}`,
      author: 'You (AtlasUser)',
      content: replyInput,
      createdAt: 'Just now',
      votes: 0
    };
    const updatedPost = {
      ...selectedPost,
      replies: [...selectedPost.replies, newRep],
      repliesCount: selectedPost.repliesCount + 1
    };
    setSelectedPost(updatedPost);
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)));
    setReplyInput('');
  };

  return (
    <div className="space-y-6 text-left pb-16 font-sans">
      {/* Top Header Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-purple-500/30 bg-gradient-to-r from-[#070d1a] via-[#0d162d] to-[#180a2b] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold uppercase">
                Community Discussions &amp; Knowledge Base
              </span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              COMMUNITY <span className="text-xs font-mono font-normal text-purple-400 uppercase tracking-widest px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30">Discussions &amp; Help</span>
            </h1>
            <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
              Connect with local AI developers, share agent workflows, troubleshoot local Ollama model setups, and ask Atlas AI for technical assistance.
            </p>
          </div>

          <button
            onClick={() => setIsNewPostOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold font-mono text-xs flex items-center gap-2 shadow-lg"
          >
            <PlusCircle className="w-4 h-4" /> Start Discussion
          </button>
        </div>
      </div>

      {/* Ask Atlas AI Community Assistant Box */}
      <div className="glass-card p-5 border-cyan-500/30 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Ask Atlas AI Community Assistant
          </h3>
          <span className="text-[10px] text-cyan-300">Gemini Cloud Primary • Ollama Fallback</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={askAiQuestion}
            onChange={(e) => setAskAiQuestion(e.target.value)}
            placeholder="Ask a technical question (e.g. 'How to fix Ollama CORS error on Windows 11')..."
            className="flex-1 p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-white outline-none focus:border-cyan-500/50"
          />
          <button
            onClick={handleAskAi}
            disabled={isAiThinking}
            className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center justify-center gap-1.5"
          >
            {isAiThinking ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {isAiThinking ? 'Searching...' : 'Ask AI'}
          </button>
        </div>

        {aiAnswer && (
          <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 space-y-1 text-cyan-200">
            <div className="font-bold text-white text-xs">AI Knowledge Base Answer:</div>
            <p className="text-[11px] leading-relaxed">{aiAnswer}</p>
          </div>
        )}
      </div>

      {/* Search & Category Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleFilter(selectedCategory, e.target.value)}
            placeholder="Search discussions by topic, hardware, or error message..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => handleFilter(e.target.value, searchQuery)}
          className="p-2.5 rounded-xl bg-gray-950 border border-gray-800 text-purple-300 font-bold outline-none"
        >
          <option value="ALL">Category: ALL</option>
          <option value="Local AI">Local AI</option>
          <option value="MCP">MCP</option>
          <option value="Agents">Agents</option>
          <option value="Automation">Automation</option>
        </select>
      </div>

      {/* Main Grid: Discussion List + Thread Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Discussion Posts List */}
        <div className="lg:col-span-7 space-y-3 font-mono text-xs">
          {posts.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className={`glass-card p-5 border transition-all cursor-pointer space-y-3 ${
                selectedPost?.id === post.id ? 'border-cyan-400 bg-cyan-950/20' : 'border-purple-500/20 hover:border-purple-500/40'
              }`}
            >
              <div className="flex items-center justify-between font-sans">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30 text-[10px] font-bold font-mono">
                    {post.category}
                  </span>
                  {post.isAccepted && (
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1 font-mono">
                      <CheckCircle2 className="w-3 h-3" /> Solved
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-gray-500 font-mono">{post.createdAt}</span>
              </div>

              <h3 className="text-base font-bold text-white font-sans leading-snug">{post.title}</h3>

              <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                <span>By {post.author}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3 text-cyan-400" /> {post.votes}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3 text-purple-400" /> {post.repliesCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Thread Inspector & Reply Form */}
        <div className="lg:col-span-5 font-mono text-xs">
          {selectedPost ? (
            <div className="glass-card p-6 border-cyan-500/30 space-y-4 sticky top-24">
              <div className="border-b border-gray-800 pb-3 space-y-2">
                <h3 className="text-base font-bold text-white font-sans leading-snug">{selectedPost.title}</h3>
                <div className="text-xs text-gray-400 font-sans">{selectedPost.content}</div>
              </div>

              {selectedPost.environmentInfo && (
                <div className="p-3 rounded-xl bg-gray-950 border border-gray-850 space-y-1 text-[10px] text-gray-400">
                  <div className="font-bold text-cyan-300 uppercase">Captured Technical Environment:</div>
                  <div>OS: {selectedPost.environmentInfo.os} • Atlas: {selectedPost.environmentInfo.atlasVersion}</div>
                  <div>Ollama: {selectedPost.environmentInfo.ollamaVersion} • Model: {selectedPost.environmentInfo.model}</div>
                </div>
              )}

              {/* Replies Stream */}
              <div className="space-y-3">
                <div className="text-[10px] font-bold text-purple-400 uppercase">Replies ({selectedPost.replies.length}):</div>
                {selectedPost.replies.map((rep) => (
                  <div key={rep.id} className="p-3 rounded-xl bg-gray-950 border border-gray-850 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-gray-400">
                      <span className="font-bold text-white">{rep.author}</span>
                      <span>{rep.createdAt}</span>
                    </div>
                    <div className="text-xs text-gray-300 font-sans">{rep.content}</div>
                  </div>
                ))}
              </div>

              {/* Add Reply Input */}
              <div className="space-y-2 pt-2 border-t border-gray-800">
                <textarea
                  value={replyInput}
                  onChange={(e) => setReplyInput(e.target.value)}
                  placeholder="Write a technical reply or solution..."
                  rows={2}
                  className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none resize-none text-xs"
                />
                <button
                  onClick={handleAddReply}
                  className="w-full py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" /> Post Reply
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card p-6 text-center text-gray-500 italic">Select a discussion post to view replies.</div>
          )}
        </div>
      </div>

      {/* Start New Discussion Modal */}
      {isNewPostOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card max-w-lg w-full p-6 border-purple-500/40 space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-purple-400" /> Start Community Discussion
              </h3>
              <button onClick={() => setIsNewPostOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-sans">
              <div>
                <label className="block text-gray-400 text-xs mb-1 font-mono">Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. How to connect PostgreSQL MCP Server to Data Hub"
                  className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none text-xs"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-xs mb-1 font-mono">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none font-mono text-xs"
                >
                  <option value="Local AI">Local AI</option>
                  <option value="MCP">MCP</option>
                  <option value="Agents">Agents</option>
                  <option value="Automation">Automation</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-400 text-xs mb-1 font-mono">Problem Summary &amp; Steps</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Describe your setup, expected behavior, and error details..."
                  rows={4}
                  className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-white outline-none text-xs resize-none"
                />
              </div>
            </div>

            <button
              onClick={handleCreatePost}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
            >
              <Send className="w-4 h-4" /> Publish Discussion Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
