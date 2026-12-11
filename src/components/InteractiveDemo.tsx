import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BarChart3, TrendingUp, RefreshCw, Layers } from 'lucide-react';

export default function InteractiveDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeResult, setActiveResult] = useState({
    question: 'Show me Q3 revenue breakdown by enterprise tier',
    sql: 'SELECT tier, SUM(arr) AS total_arr FROM subscriptions WHERE quarter = \'Q3\' GROUP BY tier ORDER BY total_arr DESC;',
    insight: 'Enterprise Tier accounts for 68% of total Q3 revenue ($10.2M), driven by a 45% expansion in the Fintech sector.',
    chartData: [
      { label: 'Tier 1 (Enterprise)', value: '$10.2M', pct: '68%' },
      { label: 'Tier 2 (Growth)', value: '$3.4M', pct: '22%' },
      { label: 'Tier 3 (Self-Serve)', value: '$1.5M', pct: '10%' }
    ]
  });

  const samplePrompts = [
    'Show me Q3 revenue breakdown by enterprise tier',
    'What is our projected customer churn for next month?',
    'Which marketing channel has the highest LTV:CAC ratio?',
    'Identify top 5 accounts at risk of downgrading'
  ];

  const handleSimulate = (promptText: string) => {
    setLoading(true);
    setQuery(promptText);
    setTimeout(() => {
      if (promptText.includes('churn')) {
        setActiveResult({
          question: promptText,
          sql: 'SELECT customer_id, health_score FROM analytics_log WHERE health_score < 40 AND last_login > 14;',
          insight: 'Projected churn for next month is 1.2% (down 0.4% from last month). 14 accounts flagged for proactive CS outreach.',
          chartData: [
            { label: 'At-Risk Accounts', value: '14 accounts', pct: '1.2%' },
            { label: 'Healthy Accounts', value: '1,120 accounts', pct: '98.8%' }
          ]
        });
      } else if (promptText.includes('marketing') || promptText.includes('channel')) {
        setActiveResult({
          question: promptText,
          sql: 'SELECT channel, AVG(ltv)/AVG(cac) AS ratio FROM attribution GROUP BY channel ORDER BY ratio DESC;',
          insight: 'Organic Search and LinkedIn ABM campaigns lead with an LTV:CAC ratio of 6.4x, outperforming paid social by 2.1x.',
          chartData: [
            { label: 'LinkedIn ABM', value: '6.4x ROI', pct: '42%' },
            { label: 'Organic Search', value: '5.8x ROI', pct: '38%' },
            { label: 'Paid Ads', value: '2.9x ROI', pct: '20%' }
          ]
        });
      } else {
        setActiveResult({
          question: promptText,
          sql: 'SELECT tier, SUM(arr) AS total_arr FROM subscriptions GROUP BY tier;',
          insight: 'Enterprise tier continues to outperform expectations with steady MoM growth across all geographic regions.',
          chartData: [
            { label: 'Tier 1 (Enterprise)', value: '$10.2M', pct: '68%' },
            { label: 'Tier 2 (Growth)', value: '$3.4M', pct: '22%' },
            { label: 'Tier 3 (Self-Serve)', value: '$1.5M', pct: '10%' }
          ]
        });
      }
      setLoading(false);
    }, 600);
  };

  return (
    <section id="demo" className="py-24 bg-slate-900/40 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
            Interactive Sandbox
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Test Natural Language Analytics
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Click any sample question below to experience how CognitiveIQ instantly translates human questions into enterprise insights.
          </p>
        </div>

        {/* Interactive Query Widget */}
        <div className="max-w-4xl mx-auto bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Top Bar */}
          <div className="px-6 py-4 bg-slate-900/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-indigo-400" />
              <span className="font-semibold text-white text-sm">CognitiveIQ Assistant</span>
            </div>
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Connected to Snowflake DB (Live)
            </div>
          </div>

          {/* Prompt Selection Buttons */}
          <div className="p-6 border-b border-slate-800/60 bg-slate-900/20">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Try asking one of these questions:
            </p>
            <div className="flex flex-wrap gap-2">
              {samplePrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSimulate(prompt)}
                  className="text-xs px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:border-indigo-500 hover:text-white transition flex items-center gap-2"
                >
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Query Display & Output Area */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* User Bubble */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-4">
                <p className="text-sm text-white font-medium">{activeResult.question}</p>
              </div>
            </div>

            {/* AI Response Area */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex-1 bg-slate-900/80 border border-indigo-500/30 rounded-xl p-6 space-y-6">
                
                {loading ? (
                  <div className="flex items-center gap-3 py-6 text-slate-400 text-sm">
                    <RefreshCw className="w-5 h-5 animate-spin text-indigo-400" />
                    <span>Analyzing vector database & generating AI insights...</span>
                  </div>
                ) : (
                  <>
                    {/* Generated SQL snippet */}
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1 font-mono">
                        <span>Generated SQL Query</span>
                        <span className="text-emerald-400">Executed in 0.12s</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-300 overflow-x-auto">
                        {activeResult.sql}
                      </div>
                    </div>

                    {/* AI Executive Summary */}
                    <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/20">
                      <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs mb-1">
                        <Sparkles className="w-4 h-4" />
                        Executive Summary
                      </div>
                      <p className="text-sm text-slate-200">
                        {activeResult.insight}
                      </p>
                    </div>

                    {/* Visual Breakdown */}
                    <div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                        Dataset Visualization
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeResult.chartData.map((cd, i) => (
                          <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                            <div className="text-xs text-slate-400 mb-1">{cd.label}</div>
                            <div className="text-lg font-bold text-white mb-0.5">{cd.value}</div>
                            <div className="text-xs text-indigo-400 font-semibold">{cd.pct} share</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
