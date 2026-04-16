export const PROJECT_INFO = {
  title: "Route Optimization for Postmen",
  subtitle: "Hybrid PSO with Greedy Approach vs Standard PSO",
  university: "Netaji Subhas University of Technology (NSUT CSE)",
  students: ["Divyam", "Laksh", "Shourya"],
};

export const ALGORITHM_DATA = {
  standard: {
    name: "Standard PSO",
    iterations: 72,
    fitness: 136537,
    description: "N-dimensional search space with slow convergence due to complex permutation space.",
    color: "#3b82f6", // Blue
  },
  hybrid: {
    name: "Hybrid PSO-Greedy",
    iterations: 23,
    fitness: 117207,
    description: "1D weight optimization driving a greedy heuristic. Fast, efficient, and avoids local optima.",
    color: "#8b5cf6", // Purple
    improvement: "14%",
  }
};

export const HOUSES = [
  { id: 0, x: 10, y: 20, priority: 1, timeWindow: "9:00 AM", timeWindowEnd: 9.0 },
  { id: 1, x: 85, y: 15, priority: 2, timeWindow: "12:00 PM", timeWindowEnd: 12.0 },
  { id: 2, x: 30, y: 75, priority: 1, timeWindow: "8:30 AM", timeWindowEnd: 8.5 },
  { id: 3, x: 65, y: 80, priority: 3, timeWindow: "4:00 PM", timeWindowEnd: 16.0 },
  { id: 4, x: 20, y: 50, priority: 2, timeWindow: "11:00 AM", timeWindowEnd: 11.0 },
  { id: 5, x: 75, y: 35, priority: 1, timeWindow: "9:30 AM", timeWindowEnd: 9.5 },
  { id: 6, x: 40, y: 10, priority: 3, timeWindow: "5:00 PM", timeWindowEnd: 17.0 },
  { id: 7, x: 55, y: 65, priority: 2, timeWindow: "1:00 PM", timeWindowEnd: 13.0 },
  { id: 8, x: 15, y: 90, priority: 1, timeWindow: "10:00 AM", timeWindowEnd: 10.0 },
  { id: 9, x: 90, y: 60, priority: 2, timeWindow: "2:00 PM", timeWindowEnd: 14.0 },
  { id: 10, x: 35, y: 40, priority: 3, timeWindow: "3:00 PM", timeWindowEnd: 15.0 },
  { id: 11, x: 70, y: 90, priority: 1, timeWindow: "8:00 AM", timeWindowEnd: 8.0 },
  { id: 12, x: 25, y: 25, priority: 2, timeWindow: "12:30 PM", timeWindowEnd: 12.5 },
  { id: 13, x: 80, y: 50, priority: 3, timeWindow: "4:30 PM", timeWindowEnd: 16.5 },
  { id: 14, x: 50, y: 85, priority: 2, timeWindow: "11:30 AM", timeWindowEnd: 11.5 },
];

export const POST_OFFICE = { x: 50, y: 50 };

export const CONVERGENCE_DATA = [
  { iter: 1, standard: 180000, hybrid: 175000 },
  { iter: 5, standard: 175000, hybrid: 140000 },
  { iter: 10, standard: 170000, hybrid: 125000 },
  { iter: 15, standard: 165000, hybrid: 118000 },
  { iter: 20, standard: 160000, hybrid: 117250 },
  { iter: 23, standard: 158000, hybrid: 117207 },
  { iter: 30, standard: 150000, hybrid: 117207 },
  { iter: 40, standard: 145000, hybrid: 117207 },
  { iter: 50, standard: 142000, hybrid: 117207 },
  { iter: 60, standard: 138000, hybrid: 117207 },
  { iter: 72, standard: 136537, hybrid: 117207 },
  { iter: 100, standard: 136537, hybrid: 117207 },
];

export const WEIGHT_EVOLUTION = [
  { iter: 1, w_prox: 0.5, w_pri: 0.5 },
  { iter: 10, w_prox: 0.6, w_pri: 0.4 },
  { iter: 25, w_prox: 0.75, w_pri: 0.25 },
  { iter: 50, w_prox: 0.85, w_pri: 0.15 },
  { iter: 75, w_prox: 0.95, w_pri: 0.05 },
  { iter: 100, w_prox: 1.0, w_pri: 0.0 },
];

export const HYBRID_ROUTE = [11, 2, 8, 4, 12, 0, 10, 6, 5, 1, 9, 13, 3, 14, 7]; // Example based on priority and proximity
