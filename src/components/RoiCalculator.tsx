import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, ArrowRight, Sparkles } from 'lucide-react';

interface RoiCalculatorProps {
  onOpenTrial: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenTrial }) => {
  const [analysts, setAnalysts] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(75);

  // Calculations
  const hoursSavedPerWeekPerAnalyst = 12;
  const totalHoursSavedMonthly = analysts * hoursSavedPerWeekPerAnalyst * 4;
  const totalMoneySavedMonthly = totalHoursSavedMonthly * hourlyRate;
  const annualSavings = totalMoneySavedMonthly * 12;

  return (
    <section id="calculator" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Calculate Your Time & Cost Savings
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how much engineering and data analyst time your team recovers with autonomous AI reporting.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-slate-900 rounded-2xl border border-slate-800 p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Sliders Side */}
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-200">
                  Number of Data Analysts / Engineers
                </label>
                <span className="text-xl font-bold text-indigo-400 font-mono">{analysts} people</span>
              </div>
              <input 
                type="range"
                min="1"
                max="50"
                value={analysts}
                onChange={(e) => setAnalysts(parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1 person</span>
                <span>50+ people</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-200">
                  Average Hourly Fully-Loaded Cost
                </label>
                <span className="text-xl font-bold text-indigo-400 font-mono">${hourlyRate}/hr</span>
              </div>
              <input 
                type="range"
                min="30"
                max="200"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>$30/hr</span>
                <span>$200/hr</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 leading-relaxed">
              💡 <span className="font-semibold text-slate-300">Calculation basis:</span> Assumes 12 hours saved per analyst weekly on manual SQL writing, ad-hoc CSV exports, and dashboard fixing.
            </div>
          </div>

          {/* Results Side */}
          <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 flex flex-col justify-between h-full">
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Estimated Annual Savings
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white mb-6 text-emerald-400">
                ${annualSavings.toLocaleString()}
              </div>

              <div className="space-y-4 border-t border-slate-900 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400" /> Monthly Hours Saved
                  </span>
                  <span className="text-base font-bold text-white font-mono">
                    {totalHoursSavedMonthly.toLocaleString()} hrs
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-400" /> Monthly Cost Savings
                  </span>
                  <span className="text-base font-bold text-white font-mono">
                    ${totalMoneySavedMonthly.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button 
                onClick={onOpenTrial}
                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition"
              >
                Claim These Savings Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};