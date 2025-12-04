// src/components/GameScreen.tsx

import React, { useEffect } from 'react';
import { useGame } from '../contexts/GameContext';
import ResourceBar from './ResourceBar';
import MenuScreen from './MenuScreen';
import GamePlayScreen from './GamePlayScreen';
import RunSummaryScreen from './RunSummaryScreen';
import FinalSummaryScreen from './FinalSummaryScreen';

const GameScreen: React.FC = () => {
  const { state } = useGame();

  // 当显示总结屏幕时，给body添加一个类来允许滚动
  useEffect(() => {
    const isSummaryScreen = state.screen === 'run-summary' || state.screen === 'summary';
    if (isSummaryScreen) {
      document.body.style.overflow = 'auto';
    } else {
      document.body.style.overflow = 'hidden';
    }

    // 清理函数
    return () => {
      document.body.style.overflow = 'hidden';
    };
  }, [state.screen]);

  // 根据屏幕类型设置容器类
  const isSummaryScreen = state.screen === 'run-summary' || state.screen === 'summary';
  const containerClass = isSummaryScreen
    ? 'screen summary-visible'
    : 'screen';

  return (
    <div className={containerClass}>
      <ResourceBar
        money={state.playerStats.money}
        time={state.playerStats.time}
        energy={state.playerStats.energy}
        rationality={state.playerStats.rationality}
        currentRun={state.currentRun}
        currentEventIndex={state.currentEventIndex}
      />
      {state.screen === 'menu' && <MenuScreen />}
      {state.screen === 'game' && <GamePlayScreen />}
      {state.screen === 'run-summary' && <RunSummaryScreen />}
      {state.screen === 'summary' && <FinalSummaryScreen />}
    </div>
  );
};

export default GameScreen;