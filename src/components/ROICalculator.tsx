import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, TrendingUp, Sparkles } from 'lucide-react';

export default function ROICalculator() {
  const [analysts, setAnalysts] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(75);

  // Calculations
  // Assume each analyst spends 25 hours/month writing SQL & building manual reports
  const hoursSavedPerAnalystMonth = 22;
  const totalHoursSavedYearly = analysts * hoursSavedPerAnalystMonth * 12;
  const annualFinancialSavings = totalHoursSavedYearly * hourlyRate;
  const estimatedRevenueLift = annualFinancialSavings * 1.8;

  return (
    <section id="roi" className="py-24 bg-gradient-to-b from-[#090D16] to-[#0F172A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5 text-emerald-400" />
            <span>ROI Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Calculate Your Team&apos;s AI Savings
          </h2>
          <p className="text-slate-300 text-lg">
            See how much engineering and analyst time NexusAI frees up while accelerating revenue decisions.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-4xl mx-auto bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Sliders */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-white">
                  Number of Data Analysts / Engineers
                </label>
                <span className="text-xl font-extrabold text-indigo-400 font-mono">{analysts}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={analysts}
                onChange={(e) => setAnalysts(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1 analyst</span>
                <span>50 analysts</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-white">
                  Average Hourly Cost ($ / hour)
                </label>
                <span className="text-xl font-extrabold text-indigo-400 font-mono">${hourlyRate}</span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>$30/hr</span>
                <span>$200/hr</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <p>
                💡 Based on benchmarks where NexusAI eliminates 22 hours of manual SQL wrangling and dashboard maintenance per analyst monthly.
              </p>
            </div>
          </div>

          {/* Right Results Box */}
          <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900 to-purple-950/60 p-8 rounded-2xl border border-indigo-500/30 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                Estimated Annual Impact
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Analyst Hours Saved</div>
                  <div className="text-3xl font-extrabold text-white font-mono">
                    {totalHoursSavedYearly.toLocaleString()} hrs <span className="text-sm font-normal text-slate-400">/ year</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Direct Labor Cost Savings</div>
                  <div className="text-3xl font-extrabold text-emerald-400 font-mono">
                    ${Math.round(annualFinancialSavings).toLocaleString()}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Est. Revenue Lift (Faster Decisions)</div>
                  <div className="text-3xl font-extrabold text-indigo-300 font-mono">
                    ${Math.round(estimatedRevenueLift).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            <a
              href="#pricing"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-center shadow-lg shadow-indigo-600/30 transition block"
            >
              Claim These Savings Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
