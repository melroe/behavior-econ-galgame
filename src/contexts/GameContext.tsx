// src/contexts/GameContext.tsx

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { PlayerStats, Event } from '../types/game';
import { initialPlayerStats } from '../data/initialState';
import { selectEventsForRun } from '../utils/eventManager';

// 游戏状态类型定义
export interface GameState {
  screen: 'menu' | 'game' | 'summary' | 'run-summary';
  currentRun: number;
  currentEventIndex: number;
  playerStats: PlayerStats;
  selectedChoices: string[]; // 记录玩家选择的选项ID
  currentEvent: Event | null;
  runEvents: Event[]; // 当前run中使用的事件列表
}

// Action类型定义
type GameAction =
  | { type: 'START_GAME' }
  | { type: 'NEXT_EVENT'; event: Event }
  | { type: 'MAKE_CHOICE'; choiceId: string; effects: any }
  | { type: 'NEXT_RUN' }
  | { type: 'SHOW_RUN_SUMMARY' }
  | { type: 'SHOW_FINAL_SUMMARY' }
  | { type: 'RESET_GAME' };

// 初始状态
const initialState: GameState = {
  screen: 'menu',
  currentRun: 1,
  currentEventIndex: 0,
  playerStats: { ...initialPlayerStats },
  selectedChoices: [],
  currentEvent: null,
  runEvents: [],
};

// Reducer函数
const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_GAME':
      // 为第一轮选择事件
      const firstRunEvents = selectEventsForRun(1);

      return {
        ...state,
        screen: 'game',
        currentRun: 1,
        currentEventIndex: 0,
        playerStats: { ...initialPlayerStats },
        selectedChoices: [],
        currentEvent: null,
        runEvents: firstRunEvents,
      };

    case 'NEXT_EVENT':
      return {
        ...state,
        currentEvent: action.event,
        screen: 'game',
      };

    case 'MAKE_CHOICE': {
      // 更新玩家状态
      const updatedStats = { ...state.playerStats };

      if (action.effects.money !== undefined) {
        updatedStats.money = Math.max(0, Math.min(1000, state.playerStats.money + action.effects.money));
      }

      if (action.effects.time !== undefined) {
        updatedStats.time = Math.max(0, Math.min(100, state.playerStats.time + action.effects.time));
      }

      if (action.effects.energy !== undefined) {
        updatedStats.energy = Math.max(0, Math.min(100, state.playerStats.energy + action.effects.energy));
      }

      if (action.effects.rationality !== undefined) {
        updatedStats.rationality = Math.max(0, Math.min(100, state.playerStats.rationality + action.effects.rationality));
      }

      if (action.effects.conceptDelta) {
        const updatedConceptScores = { ...updatedStats.conceptScores };
        Object.entries(action.effects.conceptDelta).forEach(([concept, value]) => {
          const conceptKey = concept as string;
          const numericValue = typeof value === 'number' ? value : 0;
          updatedConceptScores[conceptKey] = (updatedConceptScores[conceptKey] || 0) + numericValue;
        });
        updatedStats.conceptScores = updatedConceptScores;
      }

      // 更新选择记录
      const newSelectedChoices = [...state.selectedChoices, action.choiceId];

      // 计算下一个事件索引
      const nextEventIndex = state.currentEventIndex + 1;
      const nextScreen = nextEventIndex >= state.runEvents.length ? 'run-summary' : 'game';

      return {
        ...state,
        playerStats: updatedStats,
        selectedChoices: newSelectedChoices,
        currentEventIndex: nextEventIndex,
        screen: nextScreen,
      };
    }

    case 'NEXT_RUN': {
      // 为下一轮选择事件
      const nextRunNumber = state.currentRun + 1;
      let nextRunEvents: Event[] = [];

      if (nextRunNumber <= 3) { // 总共3轮
        nextRunEvents = selectEventsForRun(nextRunNumber);
      }

      return {
        ...state,
        currentRun: nextRunNumber,
        currentEventIndex: 0,
        screen: 'game',
        currentEvent: null,
        runEvents: nextRunEvents,
      };
    }

    case 'SHOW_RUN_SUMMARY':
      return {
        ...state,
        screen: 'run-summary',
      };

    case 'SHOW_FINAL_SUMMARY':
      return {
        ...state,
        screen: 'summary',
      };

    case 'RESET_GAME':
      return { ...initialState };

    default:
      return state;
  }
};

// 创建Context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}>({
  state: initialState,
  dispatch: () => null,
});

// Provider组件
export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

// 自定义Hook
export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};