import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, BarChart2, AlertCircle, CheckCircle2 } from 'lucide-react';

export const InteractiveDemo: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'predictions' | 'sql'>('chat');

  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; data?: any }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your CognitiveAI assistant. Ask me anything about your product metrics, churn risks, or growth levers.'
    }
  ]);

  const sampleQueries = [
    "Why did customer churn spike in Enterprise tier last month?",
    "Forecast our Q3 revenue based on current sign-up velocity.",
    "Which marketing channel has the highest LTV to CAC ratio?"
  ];

  const handleSend = (textToSend?: string) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text: q }]);
    if (!textToSend) setQuery('');
    setLoading(true);

    setTimeout(() => {
      let aiReply = "Based on our multi-variate regression analysis, churn in the Enterprise tier was driven by latency spikes in the EU-West region. We auto-scaled your clusters and retention is back to 99.4%.";
      if (q.includes("Forecast")) {
        aiReply = "Based on a 14% month-over-month growth rate, Q3 projected revenue is $4.82M (+/- 3.2% confidence interval). SaaS gross margins remain steady at 84%.";
      } else if (q.includes("marketing")) {
        aiReply = "LinkedIn Ads lead with an LTV:CAC ratio of 5.8:1, followed by organic search at 4.2:1. Recommended budget reallocation: +25% to LinkedIn.";
      }
      
      setMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
      setLoading(false);
    }, 1000);
  };

  return (
    <section id="demo" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Interactive Sandbox
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Experience CognitiveAI in Action
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Test drive our natural language analytics engine right here. Ask a business question or switch views to inspect automated predictive models.
          </p>
        </div>

        {/* Main Sandbox Container */}
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          
          {/* Sandbox Header / Tabs */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  activeTab === 'chat' 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                    : 'text-slate-400 hover:text-white bg-slate-900'
                }`}
              >
                💬 AI Chat Assistant
              </button>
              <button 
                onClick={() => setActiveTab('predictions')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  activeTab === 'predictions' 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                    : 'text-slate-400 hover:text-white bg-slate-900'
                }`}
              >
                📈 Predictive Models
              </button>
              <button 
                onClick={() => setActiveTab('sql')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  activeTab === 'sql' 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' 
                    : 'text-slate-400 hover:text-white bg-slate-900'
                }`}
              >
                ⚡ SQL Generator
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" /> Connected to Snowflake (Prod)
            </div>
          </div>

          {/* Tab Content: Chat */}
          {activeTab === 'chat' && (
            <div className="p-6 flex flex-col h-[500px]">
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      m.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-400 border border-slate-700'
                    }`}>
                      {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                      m.sender === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-slate-800 text-indigo-400 flex items-center justify-center border border-slate-700">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl rounded-tl-none text-slate-400 text-sm flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" /> Analyzing warehouse schemas & generating response...
                    </div>
                  </div>
                )}
              </div>

              {/* Suggested Quick Prompts */}
              <div className="mb-4">
                <div className="text-xs font-medium text-slate-400 mb-2">Suggested prompt queries:</div>
                <div className="flex flex-wrap gap-2">
                  {sampleQueries.map((sq, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(sq)}
                      className="text-xs bg-slate-950 hover:bg-slate-800 text-indigo-300 px-3 py-1.5 rounded-lg border border-slate-800 transition text-left"
                    >
                      {sq}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Bar */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                <input 
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything about your data (e.g., 'What drove sign-ups yesterday?')..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button 
                  onClick={() => handleSend()}
                  className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-2 shadow-lg shadow-indigo-600/25 transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Tab Content: Predictions */}
          {activeTab === 'predictions' && (
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Autonomous Machine Learning Pipeline</h3>
                  <p className="text-sm text-slate-400">Continuously training on 48 distinct business variables</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono border border-emerald-500/20">
                  Model ROC-AUC: 0.984
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Customer Lifetime Value (LTV)</div>
                  <div className="text-2xl font-bold text-white mb-2">$4,890</div>
                  <div className="text-xs text-emerald-400 flex items-center gap-1">
                    <span>↑ +12.4% vs last quarter</span>
                  </div>
                </div>
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Acquisition Cost (CAC)</div>
                  <div className="text-2xl font-bold text-white mb-2">$540</div>
                  <div className="text-xs text-emerald-400 flex items-center gap-1">
                    <span>↓ -18.2% via AI targeting</span>
                  </div>
                </div>
                <div className="bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Payback Period</div>
                  <div className="text-2xl font-bold text-white mb-2">3.4 Months</div>
                  <div className="text-xs text-indigo-400 flex items-center gap-1">
                    <span>Optimal efficiency range</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                <h4 className="text-sm font-semibold text-slate-200 mb-4">Key Revenue Drivers (SHAP Feature Importance)</h4>
                <div className="space-y-3">
                  {[ 
                    { name: 'Product Onboarding Completion Rate', val: 92 },
                    { name: 'Weekly Active Feature Usage', val: 78 },
                    { name: 'API Integration Setup Speed', val: 64 },
                    { name: 'Customer Support Response Time', val: 45 }
                  ].map((feat, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>{feat.name}</span>
                        <span className="font-mono">{feat.val}% Impact</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: `${feat.val}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab Content: SQL Generator */}
          {activeTab === 'sql' && (
            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Natural Language to Optimized SQL</h3>
                <p className="text-sm text-slate-400">CognitiveAI writes, tests, and executes complex join queries in milliseconds.</p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono mb-2">-- Prompt translated by LLM Agent:</div>
                <div className="text-sm text-indigo-300 font-medium mb-4">
                  &quot;Show me top 5 enterprise clients with highest API consumption growth this week.&quot;
                </div>

                <div className="bg-slate-900 p-4 rounded-lg font-mono text-xs text-emerald-400 border border-slate-800 overflow-x-auto">
                  <pre>
{`SELECT 
  c.company_name,
  SUM(a.api_calls) as total_calls,
  AVG(a.latency_ms) as avg_latency
FROM clients c
JOIN api_logs a ON c.id = a.client_id
WHERE c.tier = 'Enterprise'
  AND a.created_at >= NOW() - INTERVAL '7 days'
GROUP BY 1
ORDER BY total_calls DESC
LIMIT 5;`}
                  </pre>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 px-2">
                <span>Execution time: 14ms</span>
                <span>Rows returned: 5</span>
                <span className="text-emerald-400 font-medium">Cache Hit: 94%</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};