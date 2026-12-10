import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BarChart3, TrendingUp, AlertTriangle, ArrowRight, RefreshCw } from 'lucide-react';

export default function InteractiveDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'insights' | 'chart' | 'sql'>('insights');

  const sampleQuestions = [
    "Which marketing channel has the highest LTV to CAC ratio this quarter?",
    "Forecast revenue for Q4 based on historical SaaS churn rates",
    "Identify anomalous drop-offs in our onboarding funnel"
  ];

  const handleAsk = (text: string) => {
    setQuery(text);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 900);
  };

  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-[#090D16] to-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Interactive Playground</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Experience AI Analytics in Action
          </h2>
          <p className="text-slate-300 text-lg">
            Type any business question or click a prompt below to see how NexusAI instantly generates professional BI answers and predictive charts.
          </p>
        </div>

        {/* Playground Box */}
        <div className="max-w-5xl mx-auto bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          {/* Top Bar */}
          <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-sm font-semibold text-white">NexusAI Copilot v3.2</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('insights')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'insights'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                AI Insights
              </button>
              <button
                onClick={() => setActiveTab('chart')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'chart'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                Visual Chart
              </button>
              <button
                onClick={() => setActiveTab('sql')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  activeTab === 'sql'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                Generated SQL
              </button>
            </div>
          </div>

          {/* Prompt Suggestion Chips */}
          <div className="p-6 bg-slate-900/50 border-b border-slate-800/80">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Suggested Queries:</p>
            <div className="flex flex-wrap gap-2">
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAsk(q)}
                  className="text-xs bg-slate-800 hover:bg-indigo-600/30 hover:border-indigo-500/50 text-slate-200 px-3.5 py-2 rounded-xl border border-slate-700 transition text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Chat / Result Area */}
          <div className="p-6 md:p-8 min-h-[360px] flex flex-col justify-between">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                <p className="text-sm text-slate-300 font-medium">NexusAI is analyzing 2.4 million data points...</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* User Message */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-slate-300" />
                  </div>
                  <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-slate-200 text-sm max-w-2xl">
                    {query || sampleQuestions[0]}
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/30">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="space-y-4 flex-1">
                    {activeTab === 'insights' && (
                      <div className="bg-slate-900/90 p-6 rounded-2xl border border-indigo-500/30 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wide">Executive Summary</span>
                          <span className="text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2.5 py-0.5 rounded">
                            Confidence: 99.1%
                          </span>
                        </div>
                        <p className="text-slate-200 text-sm leading-relaxed">
                          Paid Search (Google Ads) yields the highest LTV:CAC ratio at <strong className="text-emerald-400">5.4x</strong>, outperforming LinkedIn Ads (3.1x) and Organic Social (2.2x). Recommended reallocation: Shift $45,000 from underperforming social campaigns to Google Search top-of-funnel keywords to maximize quarterly net new ARR by an estimated $210,000.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                            <div className="text-xs text-slate-400 mb-1">LTV / CAC Ratio</div>
                            <div className="text-xl font-bold text-white">5.4x</div>
                          </div>
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                            <div className="text-xs text-slate-400 mb-1">Projected ARR Lift</div>
                            <div className="text-xl font-bold text-emerald-400">+$210K</div>
                          </div>
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                            <div className="text-xs text-slate-400 mb-1">Payback Period</div>
                            <div className="text-xl font-bold text-white">3.2 Months</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'chart' && (
                      <div className="bg-slate-900/90 p-6 rounded-2xl border border-indigo-500/30">
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <h4 className="text-sm font-bold text-white">Channel Efficiency Comparison</h4>
                            <p className="text-xs text-slate-400">LTV vs CAC Multiplier by Acquisition Source</p>
                          </div>
                          <BarChart3 className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div className="space-y-3">
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-slate-300">Google Ads (Paid Search)</span>
                              <span className="text-emerald-400 font-bold">5.4x</span>
                            </div>
                            <div className="h-3 bg-slate-950 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 w-[90%] rounded-full" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-slate-300">LinkedIn Ads</span>
                              <span className="text-indigo-400 font-bold">3.1x</span>
                            </div>
                            <div className="h-3 bg-slate-950 rounded-full overflow-hidden">
                              <div className="h-full bg-indigo-500 w-[55%] rounded-full" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-slate-300">Organic Social</span>
                              <span className="text-slate-400 font-bold">2.2x</span>
                            </div>
                            <div className="h-3 bg-slate-950 rounded-full overflow-hidden">
                              <div className="h-full bg-slate-600 w-[38%] rounded-full" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'sql' && (
                      <div className="bg-slate-900/90 p-6 rounded-2xl border border-indigo-500/30">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-mono text-indigo-400">PostgreSQL / Snowflake Optimized</span>
                          <span className="text-xs text-slate-400">Execution time: 0.08s</span>
                        </div>
                        <pre className="bg-slate-950 p-4 rounded-xl text-xs font-mono text-emerald-300 overflow-x-auto">
                          {`SELECT 
  channel,
  SUM(lifetime_value) / NULLIF(SUM(acquisition_cost), 0) AS ltv_cac_ratio,
  COUNT(customer_id) as total_acquisitions
FROM public.attribution_model
WHERE cohort_date >= CURRENT_DATE - INTERVAL '90 days'
GROUP BY channel
ORDER BY ltv_cac_ratio DESC;`}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Input Bar */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask any question about your company data..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
              <button
                onClick={() => handleAsk(query || sampleQuestions[0])}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition"
              >
                <span>Ask AI</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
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
