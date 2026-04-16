/**
 * Ported from HybridPSO.cpp, standardPSO.cpp, and routeShow.cpp
 */

const PSO_PARTICLES = 30;
const MAX_ITERATIONS = 100;

// PSO Params (Standard & Hybrid)
const W = 0.729;
const C1 = 1.49445;
const C2 = 1.49445;
const V_MAX = 0.3;

const PENALTY_FACTOR = 50.0;

export class SimulationEngine {
  constructor(houses, postOffice) {
    this.houses = houses;
    this.postOffice = postOffice;
    this.distMatrix = this.precomputeDistances();
  }

  euclidean(a, b) {
    return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
  }

  precomputeDistances() {
    const N = this.houses.length;
    const matrix = Array.from({ length: N + 1 }, () => Array(N + 1).fill(0));

    // Distances from Post Office (index 0)
    for (let i = 0; i < N; i++) {
      const d = this.euclidean(this.postOffice, this.houses[i]);
      matrix[0][i + 1] = matrix[i + 1][0] = d;
    }

    // Distances between houses
    for (let i = 0; i < N; i++) {
      for (let j = i; j < N; j++) {
        const d = this.euclidean(this.houses[i], this.houses[j]);
        matrix[i + 1][j + 1] = matrix[j + 1][i + 1] = d;
      }
    }
    return matrix;
  }

  // --- Hybrid Logic (1D weight optimization + Greedy) ---
  runGreedy(w_prox) {
    const w_pri = 1.0 - w_prox;
    const unvisited = Array.from({ length: this.houses.length }, (_, i) => i);
    const route = [];
    let cur = 0;
    let curTime = 0, totalDist = 0, penalty = 0;

    while (unvisited.length > 0) {
      let bestScore = Infinity;
      let bestIdx = -1;
      let bestHouse = -1;

      for (let i = 0; i < unvisited.length; i++) {
        const h = unvisited[i];
        const d = this.distMatrix[cur][h + 1];
        const arrive = curTime + d;
        const slack = this.houses[h].timeWindowEnd - arrive;

        // Formula from routeShow.cpp
        const score = w_prox * d - (w_pri * slack) / this.houses[h].priority;

        if (score < bestScore) {
          bestScore = score;
          bestIdx = i;
          bestHouse = h;
        }
      }

      const d = this.distMatrix[cur][bestHouse + 1];
      curTime += d;
      totalDist += d;

      if (curTime > this.houses[bestHouse].timeWindowEnd) {
        penalty += (curTime - this.houses[bestHouse].timeWindowEnd) * PENALTY_FACTOR;
      }

      cur = bestHouse + 1;
      // Store the ACTUAL ID of the house, not just the index in the current array
      route.push(this.houses[bestHouse].id);
      unvisited.splice(bestIdx, 1);
    }

    totalDist += this.distMatrix[cur][0];
    return { fitness: totalDist + penalty, distance: totalDist, penalty, route };
  }

  solveHybrid() {
    const swarm = Array.from({ length: PSO_PARTICLES }, () => ({
      pos: Math.random(),
      vel: (Math.random() - 0.5) * 0.4,
      pbest_pos: 0,
      pbest_fit: Infinity
    }));

    let gbestFit = Infinity;
    let gbestPos = 0.5;
    const history = [];

    for (let iter = 0; iter < MAX_ITERATIONS; iter++) {
      for (let p of swarm) {
        const { fitness } = this.runGreedy(p.pos);
        if (fitness < p.pbest_fit) {
          p.pbest_fit = fitness;
          p.pbest_pos = p.pos;
        }
        if (fitness < gbestFit) {
          gbestFit = fitness;
          gbestPos = p.pos;
        }
      }

      for (let p of swarm) {
        const r1 = Math.random();
        const r2 = Math.random();
        p.vel = W * p.vel + C1 * r1 * (p.pbest_pos - p.pos) + C2 * r2 * (gbestPos - p.pos);
        p.vel = Math.max(-V_MAX, Math.min(V_MAX, p.vel));
        p.pos = Math.max(0, Math.min(1, p.pos + p.vel));
      }
      history.push({ iter: iter + 1, fitness: gbestFit });
    }

    const final = this.runGreedy(gbestPos);
    return { ...final, history };
  }

  // --- Standard Logic (N-dimensional vector + SPV Decoding) ---
  decodePosition(pos) {
    return pos
      .map((val, idx) => ({ val, idx }))
      .sort((a, b) => a.val - b.val)
      .map(p => p.idx);
  }

  calculateStandardFitness(pos) {
    const relativeRoute = this.decodePosition(pos);
    let totalDist = 0, penalty = 0, curTime = 0, cur = 0;

    for (const hIdx of relativeRoute) {
      const house = this.houses[hIdx];
      const d = this.distMatrix[cur][hIdx + 1];
      totalDist += d;
      curTime += d;
      if (curTime > house.timeWindowEnd) {
        penalty += (curTime - house.timeWindowEnd) * PENALTY_FACTOR;
      }
      cur = hIdx + 1;
    }
    totalDist += this.distMatrix[cur][0];
    
    // Return route using actual House IDs
    const route = relativeRoute.map(idx => this.houses[idx].id);
    return { fitness: totalDist + penalty, distance: totalDist, penalty, route };
  }

  solveStandard() {
    const N = this.houses.length;
    if (N === 0) return { fitness: 0, distance: 0, penalty: 0, route: [], history: [] };

    const swarm = Array.from({ length: PSO_PARTICLES }, () => {
      const pos = Array.from({ length: N }, () => (Math.random() - 0.5) * 4);
      return {
        pos,
        vel: Array.from({ length: N }, () => (Math.random() - 0.5) * 1),
        pbest_pos: [...pos],
        pbest_fit: Infinity
      };
    });

    let gbestFit = Infinity;
    let gbestPos = [];
    const history = [];

    for (let iter = 0; iter < MAX_ITERATIONS; iter++) {
      for (let p of swarm) {
        const { fitness } = this.calculateStandardFitness(p.pos);
        if (fitness < p.pbest_fit) {
          p.pbest_fit = fitness;
          p.pbest_pos = [...p.pos];
        }
        if (fitness < gbestFit) {
          gbestFit = fitness;
          gbestPos = [...p.pos];
        }
      }

      for (let p of swarm) {
        for (let i = 0; i < N; i++) {
          const r1 = Math.random();
          const r2 = Math.random();
          p.vel[i] = W * p.vel[i] + C1 * r1 * (p.pbest_pos[i] - p.pos[i]) + C2 * r2 * (gbestPos[i] - p.pos[i]);
          p.vel[i] = Math.max(-V_MAX, Math.min(V_MAX, p.vel[i]));
          p.pos[i] += p.vel[i];
        }
      }
      history.push({ iter: iter + 1, fitness: gbestFit });
    }

    const final = this.calculateStandardFitness(gbestPos);
    return { ...final, history };
  }
}
