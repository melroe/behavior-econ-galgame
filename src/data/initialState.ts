import { PlayerStats } from '../types/game';

export const initialPlayerStats: PlayerStats = {
  money: 1000,
  time: 100,
  energy: 100,
  rationality: 100,
  conceptScores: {
    loss_aversion: 0,
    framing: 0,
    anchoring: 0,
    time_discounting: 0,
    sunk_cost: 0,
  }
};