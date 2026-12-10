import React, { useState } from 'react';
import { Send, Sparkles, RefreshCw, BarChart, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function LiveDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);

  const samplePrompts = [
    'What were our top 3 acquiring channels last quarter?',
    'Forecast next month enterprise churn rate',
    'Show me average customer lifetime value by subscription tier'
  ];

  const handleRunQuery = (textToRun?: string) => {
    const q = textToRun || query;
    if (!q.trim()) return;

    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      setLoading(false);
      setResponse({
        title: `Analysis for: "${q}"`,
        summary: 'AI has synthesized 142,000 transaction events across 4 databases.',
        metrics: [
          { label: 'Primary Result', value: '+42.8% Growth' },
          { label: 'Confidence Score', value: '99.2%' },
          { label: 'Estimated Impact', value: '$184,000 ARR' }
        ],
        recommendation: 'Recommendation: Reallocate 20% of paid ad budget to organic referral programs for maximum ROI.'
      });
    }, 900);
  };

  return (
    <section id="demo" className="py-24 bg-[#0F172A]/80 border-y border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 text-xs font-semibold mb-4 border border-pink-500/20">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Playground
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Test Drive the AI Analytics Copilot
          </h2>
          <p className="text-slate-400 text-lg">
            Type any question below or pick a sample query to experience how Nexus turns plain English into boardroom-ready intelligence.
          </p>
        </div>

        {/* Sandbox Widget */}
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
          
          {/* Prompt Input Bar */}
          <div className="relative mb-6">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRunQuery()}
              placeholder="Ask anything about your business data (e.g. Show top revenue regions)..."
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl py-4 pl-5 pr-36 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm md:text-base shadow-inner"
            />
            <button 
              onClick={() => handleRunQuery()}
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-sm flex items-center gap-2 shadow-md transition disabled:opacity-50"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {loading ? 'Analyzing...' : 'Run Query'}
            </button>
          </div>

          {/* Sample Prompts Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs text-slate-400 font-medium mr-2">Try asking:</span>
            {samplePrompts.map((p, idx) => (
              <button 
                key={idx}
                onClick={() => {
                  setQuery(p);
                  handleRunQuery(p);
                }}
                className="text-xs bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Results Area */}
          {response ? (
            <div className="bg-slate-950 border border-indigo-500/40 rounded-2xl p-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-white font-bold text-base">{response.title}</h3>
                </div>
                <span className="text-xs text-indigo-400 font-mono bg-indigo-950/60 px-2.5 py-1 rounded border border-indigo-800/50">
                  Query processed in 312ms
                </span>
              </div>

              <p className="text-slate-300 text-sm mb-6">{response.summary}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {response.metrics.map((m: any, i: number) => (
                  <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <div className="text-xs text-slate-400 mb-1">{m.label}</div>
                    <div className="text-xl font-bold text-white flex items-center gap-2">
                      {m.value}
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 text-xs text-indigo-200">
                ✨ <strong className="text-white">AI Actionable Insight:</strong> {response.recommendation}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-950/50">
              <BarChart className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h4 className="text-slate-300 font-semibold mb-1">Awaiting your query</h4>
              <p className="text-xs text-slate-500">Click any sample prompt above or type your custom analytics question.</p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
