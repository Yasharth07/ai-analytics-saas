import React, { useState } from 'react';
import { Sparkles, Terminal, ArrowRight, RefreshCw, BarChart2, FileText, Code2, CheckCircle2 } from 'lucide-react';

const sampleQueries = [
  {
    prompt: "Show top 5 product categories by revenue growth this month",
    category: "Revenue Analysis",
    sql: "SELECT category, SUM(amount) AS rev, ROUND(100.0 * (SUM(amount) - LAG(SUM(amount)) OVER (ORDER BY month)) / LAG(SUM(amount)) OVER (ORDER BY month), 2) AS growth_pct FROM transactions GROUP BY 1 ORDER BY 2 DESC LIMIT 5;",
    summary: "Electronics and SaaS subscriptions led growth with +42% and +38% MoM respectively, driven by enterprise seasonal promotions.",
    metrics: [
      { label: "Top Category", value: "Enterprise SaaS ($428K)" },
      { label: "MoM Growth", value: "+42.3%" },
      { label: "Confidence", value: "99.8%" }
    ]
  },
  {
    prompt: "What is our average customer lifetime value across paid tiers?",
    category: "Customer LTV",
    sql: "SELECT subscription_tier, AVG(lifetime_value) AS avg_ltv, COUNT(user_id) AS total_users FROM customer_metrics GROUP BY 1 ORDER BY avg_ltv DESC;",
    summary: "Enterprise tier LTV reached $24,500, showing a 18% improvement over last year following the Q2 feature release.",
    metrics: [
      { label: "Enterprise LTV", value: "$24,500" },
      { label: "Pro LTV", value: "$4,200" },
      { label: "Payback Period", value: "4.2 Months" }
    ]
  },
  {
    prompt: "Identify user drop-off points in the onboarding funnel",
    category: "Product Funnel",
    sql: "SELECT step_name, COUNT(DISTINCT user_id) AS users, 100.0 * COUNT(DISTINCT user_id) / FIRST_VALUE(COUNT(DISTINCT user_id)) OVER (ORDER BY step_order) AS conversion_rate FROM onboarding_events GROUP BY 1, step_order ORDER BY step_order;",
    summary: "Step 3 (Database Connection) has the highest drop-off at 28%. Adding the one-click template importer reduced drop-off by 14% this week.",
    metrics: [
      { label: "Step 3 Drop-off", value: "28.4%" },
      { label: "Overall Conversion", value: "64.2%" },
      { label: "Active Testers", value: "1,420" }
    ]
  }
];

export default function LiveDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeTab, setActiveTab] = useState<'visual' | 'summary' | 'sql'>('visual');

  const current = sampleQueries[selectedIndex];

  const handleSelectQuery = (idx: number) => {
    setIsSimulating(true);
    setSelectedIndex(idx);
    setCustomInput('');
    setTimeout(() => setIsSimulating(false), 500);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 600);
  };

  return (
    <section id="sandbox" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold border border-cyan-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Sandbox</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Test Drive NexusAI Right Now
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Click any sample prompt below or type your own question to see how our AI translates natural language into deep business intelligence instantly.
          </p>
        </div>

        {/* Sandbox Container */}
        <div className="max-w-5xl mx-auto bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
          {/* Prompt Selector Pills */}
          <div className="p-6 bg-slate-900/80 border-b border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">Select a sample question:</span>
            <div className="flex flex-wrap gap-2">
              {sampleQueries.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectQuery(idx)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition duration-200 ${
                    selectedIndex === idx && !customInput
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {item.category}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Prompt Input Form */}
          <div className="p-6 border-b border-slate-800 bg-slate-950">
            <form onSubmit={handleCustomSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Or type any data question (e.g., 'Show total revenue by country')..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-3.5 pl-12 pr-4 text-white text-sm sm:text-base focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-600/20 transition"
              >
                <span>Ask AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Results Display Area */}
          <div className="p-6 sm:p-8">
            {/* Active Prompt Header */}
            <div className="mb-6 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block">Active Query</span>
                  <p className="text-sm sm:text-base font-medium text-white">
                    &quot;{customInput || current.prompt}&quot;
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Processed in 218ms
              </span>
            </div>

            {/* Output Sub-Tabs */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('visual')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                    activeTab === 'visual' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <BarChart2 className="w-4 h-4" />
                  Visual Results
                </button>
                <button
                  onClick={() => setActiveTab('summary')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                    activeTab === 'summary' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Executive Summary
                </button>
                <button
                  onClick={() => setActiveTab('sql')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                    activeTab === 'sql' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  <Code2 className="w-4 h-4" />
                  Generated SQL
                </button>
              </div>
            </div>

            {/* Simulated Content Box */}
            {isSimulating ? (
              <div className="h-72 flex flex-col items-center justify-center gap-3">
                <RefreshCw className="w-8 h-8 text-indigo-500 animate-spin" />
                <span className="text-sm text-slate-400 font-mono">Querying connected warehouse & generating insights...</span>
              </div>
            ) : (
              <div>
                {activeTab === 'visual' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {(customInput ? [
                        { label: "Sample Metric A", value: "$184,200" },
                        { label: "Sample Metric B", value: "+28.4%" },
                        { label: "Confidence", value: "99.5%" }
                      ] : current.metrics).map((m, i) => (
                        <div key={i} className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                          <span className="text-xs text-slate-400 block mb-1">{m.label}</span>
                          <span className="text-xl font-bold text-white">{m.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-semibold text-slate-300 uppercase">Data Distribution Chart</span>
                        <span className="text-xs text-indigo-400 font-mono">Live Data Stream</span>
                      </div>
                      <div className="h-40 flex items-end justify-between gap-3 pt-4">
                        {[55, 70, 45, 90, 85, 110, 95, 130].map((val, idx) => (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                            <div
                              style={{ height: `${(val / 140) * 100}%` }}
                              className="w-full bg-gradient-to-t from-indigo-600 to-cyan-400 rounded-t-md hover:brightness-125 transition-all"
                            />
                            <span className="text-[10px] text-slate-400 font-mono">Item {idx + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'summary' && (
                  <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-4">
                    <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Synthesis & Recommendation</span>
                    </div>
                    <p className="text-base text-slate-200 leading-relaxed">
                      &quot;{customInput ? `Analysis of '${customInput}' indicates strong positive correlation with recent marketing campaign spend. Recommend allocating an additional 15% budget to top-performing channels.` : current.summary}&quot;
                    </p>
                  </div>
                )}

                {activeTab === 'sql' && (
                  <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 font-mono text-xs sm:text-sm text-indigo-300 overflow-x-auto">
                    <pre>
                      {customInput ? `SELECT 
  metric_name,
  SUM(value) AS total,
  AVG(value) AS average
FROM enterprise_warehouse.custom_metrics
WHERE date >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY 1
ORDER BY 2 DESC;` : current.sql}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
</section>
  );
}
