import React from 'react';
import { PROJECT_INFO } from '../constants/data';
import { Play, Bookmark, GraduationCap } from 'lucide-react';

const Header = ({ onRun }) => {
  return (
    <header className="relative h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background with Grid and Gradient */}
      <div className="absolute inset-0 gradient-bg z-0" />
      <div className="absolute inset-0 opacity-10 z-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center text-white space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold border border-white/30">
          <GraduationCap size={18} />
          {PROJECT_INFO.university}
        </div>
        
        <div className="space-y-2">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight drop-shadow-xl">
            {PROJECT_INFO.title}
          </h1>
          <p className="text-xl md:text-2xl font-medium text-blue-100 opacity-90">
            {PROJECT_INFO.subtitle}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
          <div className="flex -space-x-3">
             {PROJECT_INFO.students.map((name, i) => (
               <div key={i} className="w-10 h-10 rounded-full bg-indigo-500 border-2 border-white flex items-center justify-center font-bold text-xs">
                 {name.split(' ').map(n => n[0]).join('')}
               </div>
             ))}
             <div className="pl-4 text-sm font-bold flex items-center gap-1">
               <span className="opacity-70">by</span> {PROJECT_INFO.students.join(', ')}
             </div>
          </div>

          <div className="h-8 w-[1px] bg-white/30 hidden md:block" />

          <button 
            onClick={onRun}
            className="group flex items-center gap-3 bg-white text-indigo-700 px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] shadow-2xl active:scale-95"
          >
            <Play fill="currentColor" size={24} className="group-hover:rotate-[360deg] transition-transform duration-700" />
            Run Optimization Simulation
          </button>
        </div>
      </div>

      {/* Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-slate-50" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 100%)' }} />
    </header>
  );
};

export default Header;
