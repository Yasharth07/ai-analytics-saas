import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BarChart2, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function LiveDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am your Cognitive AI Data Analyst. Ask me any business or financial question below to test my analytical engine.',
      type: 'text',
    }
  ]);

  const sampleQueries = [
    'Show monthly revenue growth for 2024',
    'What is our projected customer churn next quarter?',
    'Compare regional sales performance'
  ];

  const handleSearch = (textToRun?: string) => {
    const q = textToRun || query;
    if (!q.trim()) return;

    const newMsg = { sender: 'user', text: q, type: 'text' };
    setMessages(prev => [...prev, newMsg]);
    if (!textToRun) setQuery('');
    setLoading(true);

    setTimeout(() => {
      let botReply = {
        sender: 'bot',
        text: `Analysis complete for: "${q}". Based on 1.4M synchronized transaction records, here is your real-time breakdown:`,
        type: 'chart',
        data: [45, 62, 88, 74, 98, 120]
      };
      setMessages(prev => [...prev, botReply]);
      setLoading(false);
    }, 900);
  };

  return (
    <section id="demo" className="py-28 bg-[#090D16] border-y border-slate-900 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive AI Sandbox</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Test Drive CognitiveAI Right Now
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Type a query or click one of the preset prompts to experience instant natural language intelligence.
          </p>
        </div>

        {/* Chat / Query Simulator Window */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-w-4xl mx-auto">
          {/* Window Bar */}
          <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs text-slate-400 font-mono">cognitive-ai-query-engine.v4</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-indigo-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Model Ready (GPT-4o Enterprise)</span>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="p-6 md:p-8 min-h-[360px] max-h-[500px] overflow-y-auto space-y-6">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex items-start gap-4 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-emerald-400 border border-slate-700'
                }`}>
                  {m.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={`max-w-xl rounded-2xl p-4 text-sm ${
                  m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}>
                  <p className="leading-relaxed mb-3">{m.text}</p>
                  {m.type === 'chart' && (
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-slate-300">Generated Analytics Report</span>
                        <span className="text-xs text-emerald-400 font-mono">+41.8% vs last period</span>
                      </div>
                      <div className="h-28 flex items-end gap-2 pt-2">
                        {m.data?.map((val, i) => (
                          <div key={i} className="flex-1 bg-indigo-600/80 hover:bg-indigo-500 rounded-t transition" style={{ height: `${val}%` }} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 flex items-center justify-center">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div className="bg-slate-900 border border-slate-800 text-slate-400 px-4 py-3 rounded-2xl rounded-tl-none text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-2 text-xs">Analyzing enterprise data sources...</span>
                </div>
              </div>
            )}
          </div>

          {/* Preset Query Pills */}
          <div className="px-6 py-3 bg-slate-900/50 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400 mr-2">Try asking:</span>
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                onClick={() => handleSearch(sq)}
                className="text-xs bg-slate-800 hover:bg-indigo-600/30 hover:border-indigo-500/50 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 transition"
              >
                {sq}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Ask any question about your data in plain English..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
            />
            <button
              onClick={() => handleSearch()}
              className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              <span>Run Query</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
</div>
</div>
</div>
</section>
  );
}
