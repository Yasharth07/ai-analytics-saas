import React, { useState } from 'react';
import { Send, Bot, Sparkles, BarChart2, ArrowUpRight, RefreshCw } from 'lucide-react';

export const InteractiveDemo: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);

  const sampleQueries = [
    'Show me Q3 revenue growth by product line',
    'Which marketing channel has the highest LTV?',
    'Predict customer churn rate for next month',
    'Compare active DAU vs MAU across regions'
  ];

  const handleRunQuery = (text: string) => {
    const target = text || query;
    if (!target) return;

    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      setLoading(false);
      setResponse({
        title: target,
        sql: `SELECT date_trunc('month', created_at) as period, sum(amount) as total FROM transactions WHERE status = 'completed' GROUP BY 1 ORDER BY 1;`,
        metric: '$482,900',
        change: '+34.2% YoY',
        chartData: [40, 65, 55, 80, 95, 110]
      });
    }, 800);
  };

  return (
    <section id="demo" className="py-24 bg-slate-900 border-t border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-indigo-400 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Test drive NexusAI right now
          </h2>
          <p className="text-slate-400 text-lg">
            Click any sample prompt below or type your own question to experience instant AI data analysis.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-slate-950 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl">
          {/* Sample Prompts */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Popular Sample Prompts:
            </p>
            <div className="flex flex-wrap gap-2">
              {sampleQueries.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(prompt);
                    handleRunQuery(prompt);
                  }}
                  className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-2 rounded-xl border border-slate-800 transition"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRunQuery(query)}
              placeholder="Ask anything about your company metrics (e.g., Show top revenue sources)..."
              className="w-full pl-12 pr-32 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
            />
            <div className="absolute inset-y-2 right-2">
              <button
                onClick={() => handleRunQuery(query)}
                disabled={loading || !query}
                className="h-full px-5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-medium rounded-xl flex items-center gap-2 transition"
              >
                {loading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>Run</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Simulation Output Area */}
          {response ? (
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-bold text-white text-base">{response.title}</h3>
                </div>
                <span className="text-xs bg-indigo-950 text-indigo-300 px-3 py-1 rounded-full font-mono">
                  Generated in 0.42s
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400">Aggregated Result</span>
                  <div className="text-2xl font-extrabold text-white mt-1">{response.metric}</div>
                  <div className="flex items-center gap-1 text-xs text-emerald-400 mt-1">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>{response.change}</span>
                  </div>
                </div>

                <div className="md:col-span-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-400 mb-2 block">Underlying SQL Query</span>
                  <pre className="text-xs font-mono text-indigo-300 bg-slate-900 p-3 rounded-lg overflow-x-auto">
                    {response.sql}
                  </pre>
                </div>
              </div>

              {/* Mini Chart */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 mb-3 block">Visual Representation</span>
                <div className="h-32 flex items-end justify-between gap-4 pt-4">
                  {response.chartData.map((v: number, i: number) => (
                    <div key={i} className="w-full flex flex-col items-center gap-2">
                      <div 
                        style={{ height: `${v}%` }}
                        className="w-full bg-gradient-to-t from-indigo-600 to-pink-500 rounded-t"
                      />
                      <span className="text-[10px] text-slate-500 font-mono">T{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/50 rounded-2xl p-10 border border-slate-800 text-center">
              <Bot className="w-10 h-10 text-indigo-400 mx-auto mb-3 opacity-50" />
              <p className="text-slate-400 text-sm">
                Type a query above or select a sample prompt to generate live AI insights.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
</section>
  );
};