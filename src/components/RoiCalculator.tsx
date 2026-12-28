import React, { useState } from 'react';
import { Calculator, DollarSign, Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function RoiCalculator() {
  const [analysts, setAnalysts] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(75);
  const [hoursSpent, setHoursSpent] = useState(15);

  // Calculations
  // Each analyst spends X hours a week writing SQL / building reports. NexusAI saves ~75% of that time.
  const weeklyHoursSavedPerAnalyst = hoursSpent * 0.75;
  const totalWeeklyHoursSaved = weeklyHoursSavedPerAnalyst * analysts;
  const annualHoursSaved = totalWeeklyHoursSaved * 52;
  const annualMoneySaved = annualHoursSaved * hourlyRate;

  return (
    <section id="roi" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>ROI Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Calculate Your Team&apos;s Time & Cost Savings
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how much engineering and data analyst time you recover by replacing manual SQL writing with NexusAI Copilot.
          </p>
        </div>

        {/* Calculator Card Container */}
        <div className="max-w-5xl mx-auto bg-slate-900/90 rounded-3xl border border-slate-800 p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sliders Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Slider 1: Number of Analysts */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  Number of Data Analysts / Engineers
                </label>
                <span className="text-lg font-bold text-indigo-400 font-mono">{analysts} {analysts === 1 ? 'analyst' : 'analysts'}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={analysts}
                onChange={(e) => setAnalysts(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1</span>
                <span>25</span>
                <span>50+</span>
              </div>
            </div>

            {/* Slider 2: Average Hourly Rate */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-200">
                  Average Hourly Cost (USD)
                </label>
                <span className="text-lg font-bold text-indigo-400 font-mono">${hourlyRate}/hr</span>
              </div>
              <input
                type="range"
                min="30"
                max="200"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>$30/hr</span>
                <span>$115/hr</span>
                <span>$200/hr</span>
              </div>
            </div>

            {/* Slider 3: Hours spent on SQL / Reports weekly */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-semibold text-slate-200">
                  Hours spent per week writing ad-hoc SQL / reports
                </label>
                <span className="text-lg font-bold text-indigo-400 font-mono">{hoursSpent} hrs/wk</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                value={hoursSpent}
                onChange={(e) => setHoursSpent(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>5 hrs</span>
                <span>20 hrs</span>
                <span>35 hrs</span>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-slate-950 rounded-2xl border border-slate-800 p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 block mb-2">Projected Annual ROI</span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
                ${Math.round(annualMoneySaved).toLocaleString()}<span className="text-xs font-normal text-slate-400 block mt-1">Estimated annual savings</span>
              </h3>

              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span>Hours Saved / Year</span>
                  </div>
                  <span className="font-bold font-mono text-white">{Math.round(annualHoursSaved).toLocaleString()} hrs</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                    <span>Monthly Savings</span>
                  </div>
                  <span className="font-bold font-mono text-white">${Math.round(annualMoneySaved / 12).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href="#pricing"
                className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 transition"
              >
                <Sparkles className="w-4 h-4" />
                Claim Your Savings Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
