import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { SITE_IMAGES } from '../data/images';
import { FITNESS_PLANS, HEIGHT_WEIGHT_CHART } from '../data/medicalFitnessData';

export const FitnessPage: React.FC = () => {
  const [minHeightFilter, setMinHeightFilter] = useState<number>(0);

  const visibleHeights =
    minHeightFilter === 0
      ? HEIGHT_WEIGHT_CHART
      : HEIGHT_WEIGHT_CHART.filter((r) => Math.abs(r.heightCm - minHeightFilter) <= 5);

  return (
    <div>
      <PageHeader
        category="Medical & Physical"
        title="Fitness Plans & Height-Weight Standards"
        description="Progressive running, push-up, pull-up, and agility plans paired with Indian Army height-weight correlation tables for Male (<20 & 20–30 yrs) and Female aspirants."
        meta={['8-Week PT Roadmap', 'Army Height-Weight Chart']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Visual Banner + Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden flex flex-col">
            <div className="h-56 lg:h-64">
              <SafeImage
                src={SITE_IMAGES.fitnessDawnTrack}
                alt="Red cinder running track winding beside pine forest in golden morning mist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                Academy Day-1 Benchmarks
              </p>
              <h2 className="text-2xl font-display font-bold text-white">
                Train Before Joining, Not After
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Overweight Temporary Rejection (TR) is one of the easiest setbacks to prevent.
                Build your 2.4 km pace, strict push-ups, and core endurance 3 months ahead of SSB.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-5">
            {FITNESS_PLANS.map((plan) => (
              <div
                key={plan.level}
                className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-3"
              >
                <p className="text-xs font-mono text-[#D4AF37]">{plan.level}</p>
                <h3 className="text-xl font-display font-bold text-white">{plan.target}</h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  {plan.schedule.map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Height-Weight Chart */}
        <section className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-white">
                Indian Army Height-Weight Correlation Chart (in kg)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Reference weight ranges by age group. Slight muscular-build variations are evaluated clinically by the medical board.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="hw-filter" className="text-xs text-slate-300 whitespace-nowrap">
                Filter Height:
              </label>
              <select
                id="hw-filter"
                value={minHeightFilter}
                onChange={(e) => setMinHeightFilter(Number(e.target.value))}
                className="bg-[#101B2D] border border-slate-700 rounded px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value={0}>Show All Heights</option>
                {HEIGHT_WEIGHT_CHART.map((r) => (
                  <option key={r.heightCm} value={r.heightCm}>
                    Around {r.heightCm} cm
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#101B2D]/70 text-xs text-slate-300">
                  <th className="py-3 px-4 font-semibold">Height (cm)</th>
                  <th className="py-3 px-4 font-semibold">Male (&lt; 20 yrs)</th>
                  <th className="py-3 px-4 font-semibold">Male (20 – 30 yrs)</th>
                  <th className="py-3 px-4 font-semibold">Female (&lt; 20 yrs)</th>
                  <th className="py-3 px-4 font-semibold">Female (20 – 30 yrs)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono text-xs tabular-nums">
                {visibleHeights.map((row) => (
                  <tr key={row.heightCm} className="hover:bg-[#101B2D]/40">
                    <td className="py-3 px-4 font-semibold text-[#D4AF37]">{row.heightCm} cm</td>
                    <td className="py-3 px-4 text-slate-200">{row.maleUnder20Kg} kg</td>
                    <td className="py-3 px-4 text-[#34D399]">{row.male20To30Kg} kg</td>
                    <td className="py-3 px-4 text-slate-200">{row.femaleUnder20Kg} kg</td>
                    <td className="py-3 px-4 text-[#34D399]">{row.female20To30Kg} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
