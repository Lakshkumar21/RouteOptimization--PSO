import React from 'react';
import { Ruler, Timer, Award, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const MetricsFooter = ({ algorithm, dynamicMetrics }) => {
  const metrics = dynamicMetrics ? {
    distance: `${dynamicMetrics.distance.toFixed(1)} km`,
    penalty: dynamicMetrics.penalty.toFixed(1),
    fitness: dynamicMetrics.fitness.toLocaleString(),
    time: "Simulation Done" // We can add real timers if needed
  } : (algorithm === 'hybrid' 
    ? { distance: "842.5 km", penalty: "0.0", fitness: "117,207", time: "18 ms" }
    : { distance: "956.2 km", penalty: "4,250", fitness: "136,537", time: "142 ms" });

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-12 bg-white p-8 rounded-[40px] shadow-2xl border border-slate-100">
      <div className="flex flex-col items-center gap-2">
        <div className="p-4 bg-blue-50 text-blue-600 rounded-3xl mb-2">
          <Ruler size={32} />
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Distance</span>
        <span className="text-2xl font-black text-slate-800">{metrics.distance}</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="p-4 bg-amber-50 text-amber-600 rounded-3xl mb-2">
          <Scale size={32} />
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Late Penalty</span>
        <span className="text-2xl font-black text-slate-800">{metrics.penalty}</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-3xl mb-2">
          <Award size={32} />
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Resulting Fitness</span>
        <span className="text-2xl font-black text-emerald-600">{metrics.fitness}</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="p-4 bg-indigo-50 text-indigo-600 rounded-3xl mb-2">
          <Timer size={32} />
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Execution Time</span>
        <span className="text-2xl font-black text-slate-800">{metrics.time}</span>
      </div>
    </div>
  );
};

export default MetricsFooter;
