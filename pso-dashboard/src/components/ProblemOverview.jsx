import React from 'react';
import { Layout, Clock, Navigation, MapPin } from 'lucide-react';

const ProblemOverview = ({ count }) => {
  return (
    <div className="glass-card rounded-3xl p-6 bg-white shadow-xl">
      <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Layout size={20} className="text-primary" />
        Problem Overview
      </h4>
      
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-2xl border border-blue-100">
          <div className="bg-blue-600 text-white p-2 rounded-xl">
            <MapPin size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">Scope</p>
            <p className="text-sm font-bold text-slate-700">{count} Delivery Terminals</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 bg-violet-50 rounded-2xl border border-violet-100">
          <div className="bg-violet-600 text-white p-2 rounded-xl">
            <Navigation size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-violet-600 uppercase tracking-wider">Constraint</p>
            <p className="text-sm font-bold text-slate-700">Priority-driven Routing</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 bg-pink-50 rounded-2xl border border-pink-100">
          <div className="bg-pink-600 text-white p-2 rounded-xl">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-pink-600 uppercase tracking-wider">Window</p>
            <p className="text-sm font-bold text-slate-700">Strict Time Deadlines</p>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
        <div className="text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase">Starting Pt</p>
          <p className="text-sm font-bold text-slate-700">Post Office</p>
        </div>
        <div className="h-4 w-[1px] bg-slate-200" />
        <div className="text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase">Vehicle Cap</p>
          <p className="text-sm font-bold text-slate-700">Unlimited</p>
        </div>
        <div className="h-4 w-[1px] bg-slate-200" />
        <div className="text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase">Return Pt</p>
          <p className="text-sm font-bold text-slate-700">Post Office</p>
        </div>
      </div>
    </div>
  );
};

export default ProblemOverview;
