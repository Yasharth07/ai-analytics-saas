import React, { useState } from 'react';
import { Sparkles, Send, Terminal, Loader2, BarChart2, ArrowRight } from 'lucide-react';

export const LiveDemo: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const sampleQueries = [
    'Show forecasted ARR for Q3 by region',
    'Identify top 3 churn risk segments',
    'Analyze server latency spikes in us-east-1'
  ];

  const handleRunQuery = (text: string) => {
    const q = text || query;
    if (!q) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      setResult({
        query: q,
        sql: `SELECT region, SUM(arr) as projected_arr FROM telemetry WHERE date >= CURRENT_DATE - INTERVAL '90 days' GROUP BY 1 ORDER BY 2 DESC;`,
        insights: [
          'North America leads with $18.4M projected ARR (up 24% YoY).',
          'EMEA shows high enterprise conversion velocity.',
          'APAC churn risk remains under 1.2% threshold.'
        ],
        confidence: '99.4%'
      });
    }, 1200);
  };

  return (
    <section id="demo" className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800 px-3.5 py-1.5 rounded-full">
            Interactive Playground
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-6">
            Test drive our AI Analyst right now
          </h2>
          <p className="text-lg text-slate-300">
            Type any business question below or click a sample prompt to see instant AI SQL generation and predictive analysis.
          </p>
        </div>

        {/* Query Input Box */}
        <div className="max-w-4xl mx-auto bg-slate-950 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl mb-8">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRunQuery(query)}
                placeholder="e.g., What is our projected user growth next quarter?"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition text-sm sm:text-base"
              />
            </div>
            <button
              onClick={() => handleRunQuery(query)}
              disabled={loading}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Run AI Query</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Sample Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-2">Sample queries:</span>
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                onClick={() => {
                  setQuery(sq);
                  handleRunQuery(sq);
                }}
                className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition"
              >
                {sq}
              </button>
            ))}
          </div>
        </div>

        {/* Results Box */}
        {result && (
          <div className="max-w-4xl mx-auto bg-slate-950 p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-2xl animate-in space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-white text-sm">AI Query Result Analysis</span>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded border border-emerald-800">
                Confidence: {result.confidence}
              </span>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Generated SQL</div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 overflow-x-auto">
                {result.sql}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Key AI Insights</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.insights.map((ins: string, idx: number) => (
                  <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <p className="text-xs text-slate-200 font-medium mb-3">{ins}</p>
                    <div className="flex items-center gap-1 text-[10px] text-cyan-400">
                      <BarChart2 className="w-3 h-3" /> Verified metric
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition"
              >
                Unlock full data warehouse connectors <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};