import React from 'react';
import { motion } from 'framer-motion';
import { ALGORITHM_DATA } from '../constants/data';
import { CheckCircle, Zap, Info, ArrowUpRight } from 'lucide-react';

const AlgorithmComparison = ({ currentAlgo }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {Object.values(ALGORITHM_DATA).map((algo, index) => (
        <motion.div
          key={algo.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
          className={`relative glass-card rounded-3xl p-8 border-2 transition-all duration-500 overflow-hidden ${
            currentAlgo === (index === 0 ? 'standard' : 'hybrid')
              ? 'border-secondary bg-white ring-4 ring-secondary/5 shadow-2xl scale-105 z-10'
              : 'border-transparent opacity-60'
          }`}
        >
          {algo.improvement && (
            <div className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg animate-bounce">
              <Zap size={12} fill="currentColor" /> {algo.improvement} Improvement
            </div>
          )}

          <div className="flex items-start gap-4 mb-6">
            <div className={`p-4 rounded-2xl ${index === 0 ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
              {index === 0 ? <Info size={32} /> : <Zap size={32} />}
            </div>
            <div>
              <h4 className="text-2xl font-black text-slate-800">{algo.name}</h4>
              <p className="text-sm text-slate-500 font-medium">Phase-aware Optimization</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Iterations</span>
              <div className="text-3xl font-black text-slate-800">~{algo.iterations}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fitness</span>
              <div className="text-3xl font-black text-slate-800">{algo.fitness.toLocaleString()}</div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-slate-600 text-sm leading-relaxed min-h-[60px]">
              {algo.description}
            </p>
            
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 border-t border-slate-100 pt-4">
              <CheckCircle className="text-emerald-500" size={18} />
              {index === 0 ? 'Consistent stability' : 'Real-time convergence'}
              <ArrowUpRight className="ml-auto text-slate-300" />
            </div>
          </div>
          
          {/* Background Decoration */}
          <div className={`absolute -bottom-12 -right-12 w-32 h-32 rounded-full opacity-5 blur-2xl ${index === 0 ? 'bg-blue-600' : 'bg-purple-600'}`} />
        </motion.div>
      ))}
    </div>
  );
};

export default AlgorithmComparison;
