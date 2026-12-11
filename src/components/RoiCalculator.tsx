import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, ArrowRight } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [analysts, setAnalysts] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(75);

  // Calculations
  const hoursSavedPerWeekPerAnalyst = 14;
  const totalHoursSavedYearly = analysts * hoursSavedPerWeekPerAnalyst * 52;
  const annualSavings = totalHoursSavedYearly * hourlyRate;

  return (
    <section id="roi" className="py-28 bg-[#090D16] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <Calculator className="w-4 h-4" />
            <span>ROI Estimator</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Calculate Your Team&apos;s Time & Financial Savings
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            See how much engineering and analyst overhead CognitivePulse eliminates.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-950 border border-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl">
          {/* Sliders Side */}
          <div className="space-y-8 flex flex-col justify-center">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-white">Number of Data Analysts / Engineers</label>
                <span className="text-lg font-mono font-bold text-indigo-400">{analysts}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={analysts}
                onChange={(e) => setAnalysts(Number(e.target.value))}
                className="w-full accent-indigo-600 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>1</span>
                <span>25</span>
                <span>50</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-white">Average Hourly Cost ($)</label>
                <span className="text-lg font-mono font-bold text-indigo-400">${hourlyRate}/hr</span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-indigo-600 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>$30/hr</span>
                <span>$115/hr</span>
                <span>$200/hr</span>
              </div>
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-gradient-to-br from-indigo-950/80 to-slate-900 p-8 rounded-2xl border border-indigo-900/50 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Estimated Annual Impact</span>
              <div className="text-4xl md:text-5xl font-extrabold text-white mt-3 mb-6 font-mono">
                ${annualSavings.toLocaleString()}
              </div>

              <div className="space-y-4 pt-4 border-t border-indigo-900/60">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400" /> Hours Saved / Year
                  </span>
                  <span className="font-bold text-white font-mono">{totalHoursSavedYearly.toLocaleString()} hrs</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400" /> Efficiency Gain
                  </span>
                  <span className="font-bold text-emerald-400 font-mono">350% ROI</span>
                </div>
              </div>
            </div>

            <a
              href="#pricing"
              className="mt-8 w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              Claim Your Savings Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
