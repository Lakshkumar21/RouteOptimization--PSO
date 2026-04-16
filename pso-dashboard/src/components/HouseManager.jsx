import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit3, MapPin, Clock } from 'lucide-react';

const HouseManager = ({ houses, onDelete, onUpdate }) => {
  return (
    <div className="glass-card rounded-3xl p-6 bg-white/70 shadow-xl max-h-[400px] flex flex-col">
      <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 sticky top-0 bg-white/70 py-1 z-10">
        <MapPin size={20} className="text-secondary" />
        Delivery Terminals ({houses.length})
      </h4>
      
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {houses.map((house) => (
            <motion.div
              key={house.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm group hover:border-primary/30 transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] font-black text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full mb-1 inline-block">
                    House #{house.id + 1}
                  </span>
                  <div className="text-xs text-slate-400 font-medium">Coords: {house.x}, {house.y}</div>
                </div>
                <button 
                  onClick={() => onDelete(house.id)}
                  className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase ml-1">Priority</label>
                  <select 
                    value={house.priority}
                    onChange={(e) => onUpdate(house.id, { priority: parseInt(e.target.value) })}
                    className={`w-full text-xs font-bold py-1 px-2 rounded-lg border-0 focus:ring-2 focus:ring-primary/20 ${
                      house.priority === 1 ? 'bg-red-50 text-red-600' :
                      house.priority === 2 ? 'bg-blue-50 text-blue-600' :
                      'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <option value={1}>P1 (High)</option>
                    <option value={2}>P2 (Med)</option>
                    <option value={3}>P3 (Low)</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase ml-1">Deadline</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      step="0.5"
                      min="8"
                      max="20"
                      value={house.timeWindowEnd}
                      onChange={(e) => onUpdate(house.id, { timeWindowEnd: parseFloat(e.target.value) })}
                      className="w-full text-xs font-bold py-1 px-2 bg-slate-50 border-0 rounded-lg focus:ring-2 focus:ring-primary/20 pr-7"
                    />
                    <Clock size={12} className="absolute right-2 top-1.5 text-slate-300 pointer-events-none" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {houses.length === 0 && (
          <div className="text-center py-10 text-slate-400">
            <p className="text-sm font-medium">No terminals added.</p>
            <p className="text-[10px]">Click the map to add one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HouseManager;
