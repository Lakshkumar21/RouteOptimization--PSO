# Postman Route Optimization Dashboard

An advanced interactive dashboard for finding optimal delivery routes using Swarm Intelligence. This project compares **Standard Particle Swarm Optimization (PSO)** against a **Hybrid PSO-Greedy** approach to solve a complex Vehicle Routing Problem with Priorities and Time Windows.

## 🚀 Quick Start (Frontend)

To run the interactive dashboard locally:

```bash
cd pso-dashboard
npm install
npm run dev
```

## 🧠 Project Concept

This project solves the "Postman Route Optimization" problem, where a delivery vehicle must visit multiple terminals (houses) while respecting:
1.  **High Priority Targets**: Some houses require urgent delivery.
2.  **Strict Time Windows**: Each terminal has a deadline (e.g., 9:00 AM, 12:00 PM).
3.  **Distance Minimization**: The total route distance must be as short as possible.

### Comparison of Algorithms
- **Standard PSO**: Uses an N-dimensional search space with SPV (Smallest Position Value) decoding to find the optimal permutation of houses.
- **Hybrid PSO-Greedy**: Uses PSO to optimize the weighting factor ($w_{prox}$) of a greedy heuristic. This approach significantly reduces the search space and improves convergence speed.

## ✨ Key Features

*   **Interactive Inputting**: Click anywhere on the map to add new delivery terminals in real-time.
*   **Terminal Management**: Customize each house's priority level and time window deadline.
*   **Real-time Simulation**: Watch the swarm intelligence "draw" the optimal path dynamically.
*   **Mathematical Insights**: Compare fitness convergence and heuristic weight evolution through interactive charts.
*   **Route Sequence Print**: View the exact traversal sequence (e.g., `PO → H5 → H2 → PO`).

## 🛠 Tech Stack

*   **Frontend**: React 19, Vite, Tailwind CSS
*   **Animations**: Framer Motion
*   **Charts**: Recharts
*   **Icons**: Lucide React
*   **Core Algorithms**: Ported from original C++ implementations (`HybridPSO.cpp`, `routeShow.cpp`).

## 👥 Team Members (NSUT CSE)

*   **Divyam**
*   **Laksh**
*   **Shourya**

## 📄 Repository Structure

*   `pso-dashboard/`: React source code and frontend logic.
*   `pso-dashboard/src/logic/simulationEngine.js`: The ported PSO logic from C++.
*   `HybridPSO.cpp`: Original C++ implementation of the Hybrid Solver.
*   `standardPSO.cpp`: Original C++ implementation of the Standard Solver.
*   `daa_projectfinal.pdf`: Detailed project report.

---
*Created for the Design and Analysis of Algorithms (DAA) mini-project.*
