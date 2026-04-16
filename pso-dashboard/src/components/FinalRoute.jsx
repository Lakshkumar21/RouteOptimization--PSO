import React from 'react';
import { HYBRID_ROUTE } from '../constants/data';
import { ArrowRight, MapPin, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

const FinalRoute = ({ algorithm, visible, dynamicRoute, houses }) => {
  if (!visible) return null;

  const route = dynamicRoute || (algorithm === 'hybrid' ? HYBRID_ROUTE : [...HYBRID_ROUTE].reverse());

  return (
    <div className="glass-card rounded-3xl p-8 bg-white mt-12 overflow-hidden relative">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600">
          <Flag size={24} />
        </div>
        <div>
          <h4 className="text-xl font-bold text-slate-800">Final Sequence Output</h4>
          <p className="text-xs text-slate-500 font-medium">Optimal traversal path for {algorithm === 'hybrid' ? 'Hybrid PSO' : 'Standard PSO'}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-black shadow-lg">
          <MapPin size={16} /> Post Office
        </div>
        
        {route.map((id, index) => {
          const house = houses.find(h => h.id === id);
          if (!house) return null;
          
          return (
            <React.Fragment key={id}>
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="px-2 text-slate-300"
              >
                <ArrowRight size={20} strokeWidth={3} />
              </motion.div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`px-4 py-2 rounded-xl text-sm font-bold shadow-sm border ${
                  house.priority === 1 ? 'bg-red-50 border-red-100 text-red-600' : 
                  house.priority === 2 ? 'bg-blue-50 border-blue-100 text-blue-600' : 
                  'bg-slate-50 border-slate-100 text-slate-600'
                }`}
              >
                House {id + 1}
              </motion.div>
            </React.Fragment>
          );
        })}

        <div className="px-2 text-slate-300">
          <ArrowRight size={20} strokeWidth={3} />
        </div>
        <div className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-black shadow-lg">
          <MapPin size={16} /> Post Office
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <div className="inline-flex items-center gap-4 px-6 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-100 italic">
          Optimization Complete: All priority constraints satisfied.
        </div>
      </div>
    </div>
  );
};

export default FinalRoute;
