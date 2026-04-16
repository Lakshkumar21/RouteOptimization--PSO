import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { CONVERGENCE_DATA, WEIGHT_EVOLUTION } from '../constants/data';
import { TrendingDown, Sliders } from 'lucide-react';

const Charts = ({ history, currentAlgo }) => {
  const chartData = history 
    ? history.map(h => ({ ...h, [currentAlgo]: h.fitness }))
    : CONVERGENCE_DATA;
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mt-12">
      {/* Convergence Chart */}
      <div className="glass-card rounded-3xl p-8 bg-white">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
            <TrendingDown size={24} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">Fitness Convergence</h4>
            <p className="text-xs text-slate-500 font-medium">{history ? 'Real-time Simulation Trace' : 'Standard PSO vs Hybrid PSO-Greedy'}</p>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="iter" 
                label={{ value: 'Iterations', position: 'insideBottom', offset: -10 }} 
                tick={{fontSize: 12, fill: '#94a3b8'}}
                axisLine={false}
              />
              <YAxis 
                label={{ value: 'Fitness', angle: -90, position: 'insideLeft', offset: 10 }} 
                tick={{fontSize: 12, fill: '#94a3b8'}}
                axisLine={false}
                domain={['auto', 'auto']}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Line 
                name="Standard PSO" 
                type="monotone" 
                dataKey="standard" 
                stroke="#3b82f6" 
                strokeWidth={4} 
                dot={false}
                activeDot={{ r: 8 }}
              />
              <Line 
                name="Hybrid PSO" 
                type="monotone" 
                dataKey="hybrid" 
                stroke="#8b5cf6" 
                strokeWidth={4} 
                dot={false}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-purple-50 rounded-2xl border border-purple-100">
          <p className="text-xs text-purple-700 font-medium leading-relaxed">
            <span className="font-bold">Observation:</span> Hybrid PSO achieves 90% convergence by iteration 23, whereas Standard PSO requires 72+ iterations to reach an inferior solution.
          </p>
        </div>
      </div>

      {/* Weight Evolution Chart */}
      <div className="glass-card rounded-3xl p-8 bg-white">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-purple-100 rounded-2xl text-purple-600">
            <Sliders size={24} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-800">Heuristic Weights (Hybrid)</h4>
            <p className="text-xs text-slate-500 font-medium">Evolution of w_proximity over iterations</p>
          </div>
        </div>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEIGHT_EVOLUTION}>
              <defs>
                <linearGradient id="colorProx" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="iter" 
                tick={{fontSize: 12, fill: '#94a3b8'}}
                axisLine={false}
              />
              <YAxis 
                tick={{fontSize: 12, fill: '#94a3b8'}}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Area 
                name="Proximity (w_prox)" 
                type="monotone" 
                dataKey="w_prox" 
                stroke="#8b5cf6" 
                fillOpacity={1} 
                fill="url(#colorProx)" 
                strokeWidth={3}
              />
              <Area 
                name="Priority (w_pri)" 
                type="monotone" 
                dataKey="w_pri" 
                stroke="#f472b6" 
                fill="none" 
                strokeWidth={3}
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            <span className="font-bold">Insight:</span> The swarm learns that distance (proximity) dominates the fitness function as priority-based nodes are satisfied early in the route.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Charts;
