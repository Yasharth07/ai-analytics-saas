import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Play, CheckCircle2, Terminal, Shield, Zap, Cpu } from 'lucide-react';

const samplePrompts = [
  "What caused churn in our enterprise tier last quarter?",
  "Forecast Q4 revenue based on current pipeline velocity",
  "Show user retention breakdown by signup acquisition channel",
  "Identify top 5 upsell opportunities in the EMEA region"
];

export default function Hero() {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [loadingResult, setLoadingResult] = useState(false);
  const [activeTab, setActiveTab] = useState<'chart' | 'insight' | 'sql'>('chart');

  useEffect(() => {
    const targetText = samplePrompts[currentPromptIndex];
    let charIndex = 0;
    setDisplayText('');
    setIsTyping(true);
    setLoadingResult(false);

    const typingInterval = setInterval(() => {
      if (charIndex <= targetText.length) {
        setDisplayText(targetText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
        setLoadingResult(true);
        setTimeout(() => {
          setLoadingResult(false);
        }, 800);
      }
    }, 40);

    const promptTimer = setTimeout(() => {
      setCurrentPromptIndex((prev) => (prev + 1) % samplePrompts.length);
    }, 7000);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(promptTimer);
    };
  }, [currentPromptIndex]);

  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-400 text-xs md:text-sm font-medium shadow-inner shadow-indigo-500/10">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>Introducing Nexus Copilot 3.0 • Natural Language SQL & Analytics</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-center tracking-tight max-w-5xl mx-auto mb-6 leading-[1.1]">
          Turn Complex Data Into <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">Instant Answers</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop waiting on custom SQL queries and bottlenecked data teams. Ask questions in plain English and watch your AI analytics engine build live dashboards in seconds.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#sandbox"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-5 h-5" />
            Try Interactive Sandbox
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold rounded-2xl border border-slate-800 transition"
          >
            <Play className="w-4 h-4 text-indigo-400" />
            Watch 2-Min Demo
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-slate-400 text-xs sm:text-sm font-medium mb-16">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Connects to Snowflake, BigQuery & Postgres</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II Certified</span>
          </div>
        </div>

        {/* Interactive Hero Product Mockup */}
        <div className="max-w-5xl mx-auto bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Window Header */}
          <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-4 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                nexus-copilot-workspace // production-db-v4
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                AI Model Ready
              </span>
            </div>
          </div>

          {/* Prompt Bar Simulator */}
          <div className="p-6 border-b border-slate-800 bg-slate-900/50">
            <div className="relative flex items-center">
              <div className="absolute left-4 text-indigo-400">
                <Terminal className="w-5 h-5" />
              </div>
              <div className="w-full bg-slate-950/80 border border-slate-700/80 rounded-2xl py-4 pl-12 pr-32 text-slate-200 font-mono text-sm sm:text-base flex items-center min-h-[56px] shadow-inner">
                <span>{displayText}</span>
                {isTyping && <span className="inline-block w-2 h-5 bg-indigo-400 ml-1 animate-pulse" />}
              </div>
              <div className="absolute right-3">
                <span className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-xl shadow">
                  Analyzing...
                </span>
              </div>
            </div>
          </div>

          {/* Mockup Body: Output Switcher & Visual Result */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('chart')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${activeTab === 'chart' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  Generated Chart
                </button>
                <button
                  onClick={() => setActiveTab('insight')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${activeTab === 'insight' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  AI Executive Summary
                </button>
                <button
                  onClick={() => setActiveTab('sql')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${activeTab === 'sql' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                >
                  Generated SQL
                </button>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                <span>Executed in 312ms</span>
              </div>
            </div>

            {/* Tab Contents */}
            {loadingResult ? (
              <div className="h-64 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-slate-400 font-mono">Synthesizing metrics across 4,200,000 rows...</p>
              </div>
            ) : (
              <div>
                {activeTab === 'chart' && (
                  <div className="bg-slate-950/60 rounded-2xl p-6 border border-slate-800/80">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-200">Quarterly Trend Analysis (Q1 - Q4)</h3>
                        <p className="text-xs text-slate-400">Aggregated from stripe_subscriptions & analytics_events</p>
                      </div>
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">+34.8% YoY</span>
                    </div>
                    {/* Simulated SVG Bar / Line Chart */}
                    <div className="h-48 sm:h-56 flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2">
                      {[40, 65, 55, 80, 72, 95, 88, 110, 105, 130, 125, 155].map((val, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <div
                            style={{ height: `${(val / 160) * 100}%` }}
                            className="w-full bg-gradient-to-t from-indigo-600 to-cyan-400 rounded-t-lg transition-all duration-500 hover:brightness-125"
                          />
                          <span className="text-[10px] text-slate-400 font-mono">M{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'insight' && (
                  <div className="bg-slate-950/60 rounded-2xl p-6 border border-slate-800/80 space-y-4">
                    <div className="flex items-center gap-2 text-indigo-400 font-medium text-sm">
                      <Sparkles className="w-4 h-4" />
                      <span>Key Takeaways & Root Cause Analysis</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      &quot;The primary driver of last quarter&apos;s enterprise tier churn was traced to delayed API response times during the migration window in week 6. Accounts utilizing webhook notifications experienced 2.4x higher cancellation rates.&quot;
                    </p>
                    <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/20 flex items-start gap-3">
                      <Shield className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                      <div className="text-xs text-slate-300">
                        <span className="font-semibold text-white block mb-0.5">Recommended Action:</span>
                        Deploy webhook retry logic and offer a 15% service credit to affected accounts. Estimated retention recovery: 82%.
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sql' && (
                  <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800/80 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto">
                    <pre className="text-indigo-300">
                      {`SELECT 
  DATE_TRUNC('month', created_at) AS month,
  tier,
  COUNT(DISTINCT user_id) AS active_users,
  SUM(MRR) AS total_mrr
FROM 
  production_db.subscriptions
WHERE 
  status = 'active'
  AND created_at >= NOW() - INTERVAL '12 months'
GROUP BY 1, 2
ORDER BY 1 DESC;`}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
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
