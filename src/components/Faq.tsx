import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does CognitiveAI connect to my data warehouse?",
      a: "CognitiveAI connects securely via read-only OAuth or connection string to Snowflake, BigQuery, Postgres, Redshift, MySQL, and Databricks. Setup takes under 5 minutes with zero data replication required."
    },
    {
      q: "Is my company data secure and private?",
      a: "Yes. We are SOC2 Type II and GDPR compliant. Your data is encrypted in transit and at rest. We never use your proprietary warehouse data to train public foundation LLMs."
    },
    {
      q: "Do I need a data engineer to set this up?",
      a: "Not at all. Product managers, founders, and finance leads can connect data sources and start asking questions in plain English immediately."
    },
    {
      q: "Can I customize the anomaly alert thresholds?",
      a: "Yes! You can set custom sensitivity thresholds for drop-offs in conversion, revenue spikes, or API latency, and route alerts directly to Slack channels or PagerDuty."
    },
    {
      q: "What happens after my 14-day free trial?",
      a: "You can choose to upgrade to one of our paid plans or your account automatically downgrades to a read-only preview mode. No surprise charges."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
            Got Questions?
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything you need to know about CognitiveAI and data integration.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden transition"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className="text-base font-semibold text-white">
                  {faq.q}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-slate-900 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};