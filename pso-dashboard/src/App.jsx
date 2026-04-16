import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ProblemOverview from './components/ProblemOverview';
import InteractiveMap from './components/InteractiveMap';
import AlgorithmComparison from './components/AlgorithmComparison';
import Charts from './components/Charts';
import MetricsFooter from './components/MetricsFooter';
import FinalRoute from './components/FinalRoute';
import HouseManager from './components/HouseManager';
import { Play, RotateCcw, AlertTriangle, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationEngine } from './logic/simulationEngine';
import { HOUSES as INITIAL_HOUSES, POST_OFFICE } from './constants/data';

function App() {
  const [houses, setHouses] = useState(INITIAL_HOUSES);
  const [algorithm, setAlgorithm] = useState('hybrid');
  const [showRoute, setShowRoute] = useState(false);
  const [showViolations, setShowViolations] = useState(false);
  const [results, setResults] = useState(null);

  const handleRunSimulation = () => {
    if (houses.length === 0) return;
    setShowRoute(false);
    
    const engine = new SimulationEngine(houses, POST_OFFICE);
    
    // Run real-time simulation based on ported C++ logic
    const simulationResult = algorithm === 'hybrid' 
      ? engine.solveHybrid() 
      : engine.solveStandard();
    
    setResults(simulationResult);
    setTimeout(() => setShowRoute(true), 100);
  };

  const handleReset = () => {
    setHouses(INITIAL_HOUSES);
    setShowRoute(false);
    setResults(null);
  };

  const handleAddHouse = useCallback((x, y) => {
    const newId = houses.length > 0 ? Math.max(...houses.map(h => h.id)) + 1 : 0;
    const newHouse = {
      id: newId,
      x: Math.round(x),
      y: Math.round(y),
      priority: 2,
      timeWindow: "12:00 PM",
      timeWindowEnd: 12.0
    };
    setHouses(prev => [...prev, newHouse]);
    setResults(null);
    setShowRoute(false);
  }, [houses]);

  const handleDeleteHouse = (id) => {
    setHouses(prev => prev.filter(h => h.id !== id));
    setResults(null);
    setShowRoute(false);
  };

  const handleUpdateHouse = (id, updates) => {
    setHouses(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
    setResults(null);
    setShowRoute(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 selection:bg-purple-200">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400 rounded-full blur-[120px]" />
      </div>

      <Header onRun={handleRunSimulation} />

      <main className="max-w-7xl mx-auto px-6 space-y-12 relative z-10 -mt-12">
        {/* Top Controls & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-6">
            <ProblemOverview count={houses.length} />
            
            <HouseManager 
              houses={houses} 
              onDelete={handleDeleteHouse} 
              onUpdate={handleUpdateHouse} 
            />

            {/* Interactive Controls Card */}
            <div className="glass-card rounded-3xl p-6 bg-white shadow-xl">
              <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <RotateCcw size={20} className="text-primary" />
                Simulation Settings
              </h4>
              
              <div className="space-y-6">
                <div className="flex gap-2">
                   <button 
                    onClick={handleReset}
                    className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl font-bold text-sm transition-all"
                  >
                    Reset to Default
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-500">Methodology</p>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl">
                    <button 
                      onClick={() => setAlgorithm('standard')}
                      className={`py-2 px-4 rounded-xl text-sm font-bold transition-all ${algorithm === 'standard' ? 'bg-white shadow-md text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Standard PSO
                    </button>
                    <button 
                      onClick={() => setAlgorithm('hybrid')}
                      className={`py-2 px-4 rounded-xl text-sm font-bold transition-all ${algorithm === 'hybrid' ? 'bg-white shadow-md text-purple-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      Hybrid PSO
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleRunSimulation}
                  disabled={houses.length === 0}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-blue-200"
                >
                  <Play size={20} fill="currentColor" />
                  Run Optimization
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <InteractiveMap 
              houses={houses}
              showRoute={showRoute} 
              algorithm={algorithm} 
              dynamicRoute={results?.route} 
              onAddHouse={handleAddHouse}
            />
          </div>
        </div>

        {/* Algorithm Comparison Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-800">Algorithm Performance</h2>
            <p className="text-slate-500 font-medium">Quantifying the efficiency of the Hybrid PSO-Greedy approach</p>
          </div>
          <AlgorithmComparison currentAlgo={algorithm} />
        </section>

        {/* Analytics Section */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-slate-800">Mathematical Insights</h2>
            <p className="text-slate-500 font-medium">Convergence speed and weighted heuristic stabilization</p>
          </div>
          <Charts history={results?.history} currentAlgo={algorithm} />
        </section>

        {/* Final Route Display */}
        <FinalRoute algorithm={algorithm} visible={showRoute} dynamicRoute={results?.route} houses={houses} />

        {/* Metrics Footer */}
        <MetricsFooter algorithm={algorithm} dynamicMetrics={results} />
      </main>
    </div>
  );
}

export default App;
