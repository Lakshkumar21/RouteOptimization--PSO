import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POST_OFFICE } from '../constants/data';
import { Map as MapIcon, Star, Activity, PlusCircle, Navigation, Info } from 'lucide-react';

const InteractiveMap = ({ houses, showRoute, algorithm, dynamicRoute, onAddHouse }) => {
  const [animatedSegments, setAnimatedSegments] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const scale = 5;

  // 1. Construct the Full Coordination Path (The Heart Logic)
  // PO -> House Sequence -> PO
  const fullPath = useMemo(() => {
    if (!dynamicRoute || dynamicRoute.length === 0) return [];
    
    const nodes = [POST_OFFICE];
    dynamicRoute.forEach(id => {
      const house = houses.find(h => h.id === id);
      if (house) nodes.push(house);
    });
    nodes.push(POST_OFFICE);
    return nodes;
  }, [dynamicRoute, houses]);

  // 2. Manage Segment Animation
  useEffect(() => {
    if (showRoute && fullPath.length > 1) {
      setIsSimulating(true);
      setAnimatedSegments([]);
      
      let i = 0;
      const totalSegments = fullPath.length - 1;
      
      const interval = setInterval(() => {
        if (i < totalSegments) {
          const from = fullPath[i];
          const to = fullPath[i+1];
          setAnimatedSegments(prev => [...prev, { from, to, id: `seg-${i}` }]);
          i++;
        } else {
          setIsSimulating(false);
          clearInterval(interval);
        }
      }, 400); // 400ms per segment for a professional feel

      return () => clearInterval(interval);
    } else {
      setAnimatedSegments([]);
      setIsSimulating(false);
    }
  }, [showRoute, fullPath]);

  const handleMapClick = (e) => {
    if (isSimulating) return;
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgPt = pt.matrixTransform(svg.getScreenCTM().inverse());
    
    const logicX = svgPt.x / scale;
    const logicY = svgPt.y / scale;
    
    if (logicX >= 0 && logicX <= 100 && logicY >= 0 && logicY <= 100) {
      onAddHouse(logicX, logicY);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 1: return '#ef4444'; // Red
      case 2: return '#3b82f6'; // Blue
      case 3: return '#94a3b8'; // SLate
      default: return '#cbd5e1';
    }
  };

  return (
    <div className="relative glass-card rounded-[2rem] p-8 overflow-hidden bg-white/70 shadow-2xl border border-white/50">
      {/* Header with Stats */}
      <div className="flex justify-between items-center mb-6">
        <div className="space-y-1">
          <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3 tracking-tight">
            <div className="p-2 bg-primary/10 rounded-xl">
              <MapIcon className="text-primary" size={24} />
            </div>
            Optimization Canvas
          </h3>
          <p className="text-slate-500 text-sm font-medium">Real-time particle swarm visualization</p>
        </div>
        
        <div className="flex items-center gap-6 bg-slate-100/50 p-3 rounded-2xl border border-slate-200/50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm shadow-red-200" />
            <span className="text-xs font-bold text-slate-600 tracking-tight">P1 Priority</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm shadow-blue-200" />
            <span className="text-xs font-bold text-slate-600 tracking-tight">P2 Priority</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Navigation size={14} />
            <span className="text-xs font-bold tracking-tight">100 x 100 Grid</span>
          </div>
        </div>
      </div>

      {/* Main Map SVG Area */}
      <div className="relative aspect-square w-full bg-slate-900 rounded-[1.5rem] overflow-hidden shadow-inner border-[4px] border-slate-800">
        {/* SVG Content */}
        <svg 
          viewBox="0 0 500 500" 
          className={`w-full h-full ${!isSimulating ? 'cursor-crosshair' : ''}`}
          onClick={handleMapClick}
        >
          {/* 1. Background Grid Layer */}
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            </pattern>
            <radialGradient id="houseGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
            </radialGradient>
            
            {/* Pulsing Flow Filter */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <rect width="500" height="500" fill="url(#grid)" />
          <circle cx="250" cy="250" r="200" fill="none" stroke="white" strokeOpacity="0.02" strokeWidth="1" />
          <circle cx="250" cy="250" r="100" fill="none" stroke="white" strokeOpacity="0.02" strokeWidth="1" />

          {/* 2. Route Layer (The Path) */}
          <g className="route-lines" filter="url(#glow)">
            <AnimatePresence>
              {animatedSegments.map((seg, idx) => {
                const color = algorithm === 'hybrid' ? '#a855f7' : '#3b82f6';
                const isFinal = idx === animatedSegments.length - 1 && !isSimulating && idx === fullPath.length - 2;
                
                return (
                  <g key={seg.id}>
                    {/* The Base Line */}
                    <motion.line
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      x1={seg.from.x * scale}
                      y1={seg.from.y * scale}
                      x2={seg.to.x * scale}
                      y2={seg.to.y * scale}
                      stroke={color}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    
                    {/* Directional "Particle" Flow Animation */}
                    <motion.circle
                      r="2"
                      fill="white"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0],
                        cx: [seg.from.x * scale, seg.to.x * scale],
                        cy: [seg.from.y * scale, seg.to.y * scale]
                      }}
                      transition={{ 
                        duration: 1.2, 
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.1
                      }}
                    />
                  </g>
                );
              })}
            </AnimatePresence>
          </g>

          {/* 3. Terminal/House Markers Layer */}
          {houses.map((house) => (
            <motion.g
              key={`house-${house.id}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer"
            >
              {/* Ripple Effect for visited nodes */}
              {animatedSegments.some(s => s.to.id === house.id) && (
                 <motion.circle
                  cx={house.x * scale}
                  cy={house.y * scale}
                  r="15"
                  fill="none"
                  stroke={getPriorityColor(house.priority)}
                  strokeWidth="1"
                  initial={{ scale: 0.5, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              )}

              {/* House Core */}
              <circle
                cx={house.x * scale}
                cy={house.y * scale}
                r="7"
                fill={getPriorityColor(house.priority)}
                className="drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
              />
              <circle
                cx={house.x * scale}
                cy={house.y * scale}
                r="7"
                fill="url(#houseGradient)"
              />
              
              {/* Label */}
              <rect 
                x={house.x * scale - 12} 
                y={house.y * scale - 24} 
                width="24" 
                height="14" 
                rx="4" 
                fill="rgba(15, 23, 42, 0.8)" 
              />
              <text 
                x={house.x * scale} 
                y={house.y * scale - 14} 
                textAnchor="middle" 
                className="text-[8px] font-black fill-white pointer-events-none"
              >
                H{house.id + 1}
              </text>
            </motion.g>
          ))}

          {/* 4. Post Office Hub (The Origin) */}
          <motion.g
            animate={{ 
              filter: isSimulating ? 'drop-shadow(0 0 12px rgba(234, 179, 8, 0.8))' : 'none'
            }}
          >
            <motion.circle
              cx={POST_OFFICE.x * scale}
              cy={POST_OFFICE.y * scale}
              r="24"
              fill="rgba(234, 179, 8, 0.1)"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
            <Star 
              className="text-yellow-500 fill-yellow-500 drop-shadow-md" 
              x={POST_OFFICE.x * scale - 12} 
              y={POST_OFFICE.y * scale - 12} 
              size={24} 
            />
            <text 
              x={POST_OFFICE.x * scale} 
              y={POST_OFFICE.y * scale + 30} 
              textAnchor="middle" 
              className="text-[10px] font-black fill-white uppercase tracking-widest opacity-80"
            >
              Post Office
            </text>
          </motion.g>
        </svg>

        {/* Global Loading Overlay */}
        <AnimatePresence>
          {isSimulating && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-[2px] pointer-events-none"
            >
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="bg-white/10 p-4 rounded-3xl border border-white/20 shadow-2xl"
              >
                <Activity className="text-white" size={40} />
              </motion.div>
              <div className="mt-4 flex flex-col items-center gap-1">
                <span className="text-white font-black uppercase tracking-[0.2em] text-sm">Synchronizing Swarm</span>
                <span className="text-white/60 text-[10px] font-medium tracking-widest">{algorithm === 'hybrid' ? 'PSO + M-GREEDY' : 'STANDARD SPV-PSO'}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Legend/Seq Display */}
      <div className="mt-8 space-y-6">
        <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
          <Info className="text-blue-500" size={18} />
          <p className="text-xs text-blue-800 font-medium leading-relaxed italic">
            <strong>Interactive Canvas:</strong> Click anywhere on the grid to drop a new delivery terminal. The optimization engine will recalculate the optimal path sequence automatically.
          </p>
        </div>
        
        {!isSimulating && showRoute && dynamicRoute && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="pt-6 border-t border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Optimized Route Sequence</span>
              <span className="text-[10px] font-bold text-primary px-2 py-1 bg-primary/5 rounded-lg border border-primary/10">Full Loop (V-Start to V-End)</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 p-4 bg-slate-50/80 rounded-2xl border border-slate-100 shadow-inner overflow-x-auto no-scrollbar">
              <div className="flex items-center gap-2">
                <span className="bg-slate-800 text-white px-3 py-1.5 rounded-xl font-black text-[10px] shadow-sm tracking-tighter">PO</span>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              </div>

              {dynamicRoute.map((id, idx) => {
                const house = houses.find(h => h.id === id);
                return (
                  <motion.div 
                    key={`seq-item-${id}-${idx}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-1.5 group"
                  >
                    <span className={`px-3 py-1.5 rounded-xl font-bold text-[10px] shadow-sm min-w-[36px] text-center transition-all group-hover:scale-105 ${
                      house?.priority === 1 ? 'bg-red-500 text-white' :
                      house?.priority === 2 ? 'bg-blue-500 text-white' :
                      'bg-slate-400 text-white'
                    }`}>
                      #{id + 1}
                    </span>
                    {idx < dynamicRoute.length - 1 && (
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    )}
                  </motion.div>
                );
              })}

              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1" />
                <span className="bg-slate-800 text-white px-3 py-1.5 rounded-xl font-black text-[10px] shadow-sm tracking-tighter">PO</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default InteractiveMap;
