import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, ArrowRight, CheckCircle2, BarChart3, Database } from 'lucide-react';

export default function InteractiveDemo() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'sql' | 'forecast'>('chat');

  const sampleQuestions = [
    "Which user segment has the highest 90-day LTV?",
    "Predict next month's churn rate for enterprise accounts",
    "Show top 3 conversion bottlenecks in our checkout flow",
  ];

  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; data?: any }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your OmniPulse AI analyst. Ask me any question about your revenue, user behavior, or forecasts in plain English.',
    }
  ]);

  const handleSend = (textToSend?: string) => {
    const question = textToSend || query;
    if (!question.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: question }]);
    if (!textToSend) setQuery('');
    setLoading(true);

    setTimeout(() => {
      let aiReply = "Based on our multi-tenant data warehouse analysis, your SaaS enterprise tier currently boasts a 94.2% net revenue retention (NRR).";
      let extraData = null;

      if (question.toLowerCase().includes('ltv')) {
        aiReply = "Enterprise accounts on annual billing have the highest 90-day LTV at $14,250, outpacing self-serve monthly tiers by 3.4x.";
        extraData = { title: "LTV by Segment", values: ["Enterprise: $14.2k", "Mid-Market: $5.8k", "Self-Serve: $1.4k"] };
      } else if (question.toLowerCase().includes('churn')) {
        aiReply = "Predicted enterprise churn next month is extremely low at 1.1%. However, self-serve tier shows a slight uptick in day-14 drop-offs.";
        extraData = { title: "Churn Risk Matrix", values: ["High Risk: 14 users", "Medium Risk: 62 users", "Low Risk: 1,840 users"] };
      } else if (question.toLowerCase().includes('conversion') || question.toLowerCase().includes('bottleneck')) {
        aiReply = "We detected a 14.2% drop-off at the billing information step. Recommending immediate one-click Apple Pay / Google Pay integration.";
        extraData = { title: "Conversion Funnel", values: ["Sign Up: 100%", "Workspace Created: 82%", "Billing Added: 67.8%"] };
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiReply, data: extraData }]);
      setLoading(false);
    }, 1000);
  };

  return (
    <section id="demo" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive AI Analyst Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Talk to Your Database Like a Colleague
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            No more writing complex SQL or waiting weeks for BI reports. Type your question or click a preset below to see OmniPulse AI in action.
          </p>
        </div>

        {/* Main Simulator Box */}
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Top Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-900/50 px-6 py-3 items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${activeTab === 'chat' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Bot className="w-4 h-4" />
                AI Chat Agent
              </button>
              <button
                onClick={() => setActiveTab('sql')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${activeTab === 'sql' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <Database className="w-4 h-4" />
                Auto-SQL
              </button>
              <button
                onClick={() => setActiveTab('forecast')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${activeTab === 'forecast' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
              >
                <BarChart3 className="w-4 h-4" />
                Predictive Model
              </button>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Connection: Snowflake + Stripe</span>
            </div>
          </div>

          {activeTab === 'chat' ? (
            <div className="p-6 flex flex-col h-[480px]">
              
              {/* Message History area */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-sky-500/20 text-sky-400 border border-sky-500/30'}`}>
                      {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 border border-slate-700/60 rounded-tl-none'}`}>
                      <p>{m.text}</p>
                      
                      {m.data && (
                        <div className="mt-3 p-3 rounded-xl bg-slate-900/80 border border-slate-700">
                          <p className="text-xs font-semibold text-sky-400 mb-2 flex items-center gap-1.5">
                            <BarChart3 className="w-3.5 h-3.5" />
                            {m.data.title}
                          </p>
                          <div className="space-y-1.5">
                            {m.data.values.map((v: string, idx: number) => (
                              <div key={idx} className="text-xs bg-slate-800 px-2.5 py-1.5 rounded-md text-slate-300 font-mono flex items-center justify-between">
                                <span>{v.split(':')[0]}</span>
                                <span className="text-indigo-300 font-bold">{v.split(':')[1]}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-800 rounded-2xl px-4 py-3 text-sm text-slate-300 border border-slate-700/60 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce [animation-delay:0.4s]" />
                      <span className="ml-2 text-xs text-slate-400">Analyzing multi-terabyte data warehouse...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Preset Quick Questions */}
              <div className="mb-3 flex flex-wrap gap-2">
                {sampleQuestions.map((sq, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(sq)}
                    className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition flex items-center gap-1.5"
                  >
                    <span>{sq}</span>
                    <ArrowRight className="w-3 h-3 text-indigo-400" />
                  </button>
                ))}
              </div>

              {/* Input Bar */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything about your revenue, churn, or user analytics..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                />
                <button
                  onClick={() => handleSend()}
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition flex items-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>

            </div>
          ) : activeTab === 'sql' ? (
            <div className="p-6 space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span>Generated via Natural Language Processing</span>
                <span className="text-emerald-400 font-sans">Execution Time: 18ms</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-indigo-300 overflow-x-auto">
                <code>
                  {`SELECT 
  customer_segment, 
  COUNT(user_id) as total_users,
  SUM(monthly_recurring_revenue) as total_mrr,
  AVG(churn_probability_score) as avg_churn_risk
FROM dw_enterprise_metrics
WHERE active_subscription = true
GROUP BY customer_segment
ORDER BY total_mrr DESC;`}
                </code>
              </div>
              <p className="text-xs text-slate-400 font-sans">
                OmniPulse automatically builds optimized SQL queries directly against Snowflake, BigQuery, Redshift, or Postgres with zero schema configuration required.
              </p>
            </div>
          ) : (
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 mb-1">Q3 Revenue Forecast</p>
                  <p className="text-2xl font-bold text-white">$1.85M</p>
                  <span className="text-xs text-emerald-400 font-semibold">98.4% Confidence Interval</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 mb-1">Projected Upsell Pipeline</p>
                  <p className="text-2xl font-bold text-white">$340,000</p>
                  <span className="text-xs text-sky-400 font-semibold">42 Enterprise Accounts</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs text-slate-400 mb-1">Anomaly Detection</p>
                  <p className="text-2xl font-bold text-white">0 Critical</p>
                  <span className="text-xs text-emerald-400 font-semibold">All systems nominal</span>
                </div>
              </div>
              <p className="text-xs text-slate-400">
                Machine learning models retrain every 4 hours using real-time event streams from your application backend and payment gateway.
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}