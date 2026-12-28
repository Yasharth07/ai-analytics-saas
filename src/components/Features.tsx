import React, { useState } from 'react';
import { MessageSquareText, BarChart3, Workflow, Lock, ArrowRight, Zap, Check } from 'lucide-react';

const featuresData = [
  {
    id: 'copilot',
    title: 'Natural Language Copilot',
    subtitle: 'Ask questions like you are talking to a senior data analyst',
    description: 'Our fine-tuned LLM understands complex business jargon, metrics definitions, and custom schemas. No need to memorize table names or write brittle SQL joins.',
    icon: MessageSquareText,
    badge: 'Popular',
    highlights: [
      'Context-aware schema mapping across multiple DBs',
      'Supports follow-up conversational refinements',
      'Automatic typo & synonym correction for metric names'
    ]
  },
  {
    id: 'dashboards',
    title: 'Autonomous Dashboards',
    subtitle: 'Self-updating visual reports built in seconds',
    description: 'NexusAI doesn&apos;t just answer one-off questions; it groups related insights into stunning, executive-ready dashboards that update in real-time as your data refreshes.',
    icon: BarChart3,
    badge: 'Real-Time',
    highlights: [
      'Drag-and-drop customization with AI layout assistant',
      'Instant PDF, Slack, and email scheduled digests',
      'Anomaly highlighting with automated root-cause alerts'
    ]
  },
  {
    id: 'workflows',
    title: 'Automated AI Workflows',
    subtitle: 'Trigger actions based on critical metric threshold breaches',
    description: 'Connect your analytics directly to your business tools. Automatically alert sales when churn risk spikes or notify marketing when conversion velocity surges.',
    icon: Workflow,
    badge: 'Automation',
    highlights: [
      'Integrations with Slack, HubSpot, Salesforce, and Webhooks',
      'Custom conditional triggers & threshold alerts',
      'Zero-code workflow builder'
    ]
  },
  {
    id: 'security',
    title: 'Enterprise Security & Governance',
    subtitle: 'Bank-grade security with strict column-level permissions',
    description: 'Keep your sensitive data secure. NexusAI operates with zero-retention models, role-based access control (RBAC), and automatic PII masking.',
    icon: Lock,
    badge: 'SOC2 Type II',
    highlights: [
      'Column & row-level security enforcement',
      'On-premise deployment options for strict compliance',
      'Complete audit trail of every query executed'
    ]
  }
];

export default function Features() {
  const [activeFeature, setActiveFeature] = useState(featuresData[0]);

  return (
    <section id="features" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Powerful Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Everything You Need to Scale Data-Driven Decisions
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Replace clunky BI tools and overworked analysts with an AI engine built for modern enterprise speed.
          </p>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Tab Selection List */}
          <div className="lg:col-span-5 space-y-4">
            {featuresData.map((item) => {
              const Icon = item.icon;
              const isActive = activeFeature.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveFeature(item)}
                  className={`w-full text-left p-6 rounded-2xl transition duration-300 flex items-start gap-4 border ${
                    isActive
                      ? 'bg-slate-900 border-indigo-500/50 shadow-xl shadow-indigo-600/10' 
                      : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                  }`}
                >
                  <div className={`p-3 rounded-xl shrink-0 ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${isActive ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-slate-800 text-slate-400'}`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 line-clamp-2">{item.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feature Showcase Display Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/90 rounded-3xl border border-slate-800 p-8 shadow-2xl relative overflow-hidden">
              {/* Background gradient glow */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  <activeFeature.icon className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Feature Deep Dive</span>
                  <h3 className="text-2xl font-bold text-white">{activeFeature.title}</h3>
                </div>
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-8">
                {activeFeature.description}
              </p>

              <div className="space-y-4 mb-8">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Key Capabilities:</h4>
                {activeFeature.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">Ready to integrate in 5 minutes</span>
                <a
                  href="#sandbox"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition"
                >
                  Test this live
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</section>
  );
}
