// src/components/RunSummaryScreen.tsx

import React from 'react';
import { useGame } from '../contexts/GameContext';
import ConceptExplanation from './ConceptExplanation';
import { getConceptName } from '../utils/eventManager';

// 计算评分的辅助函数
const calculateScore = (money: number, time: number, energy: number, rationality: number): string => {
  const average = (money + time + energy + rationality) / 4;

  if (average >= 80) return '优秀';
  if (average >= 60) return '良好';
  if (average >= 40) return '中等';
  return '需要改进';
};

const RunSummaryScreen: React.FC = () => {
  const { state, dispatch } = useGame();

  const nextRun = () => {
    if (state.currentRun < 3) { // 假设总共有3个run
      dispatch({ type: 'NEXT_RUN' });
    } else {
      dispatch({ type: 'SHOW_FINAL_SUMMARY' });
    }
  };

  // 计算本学期评分
  const performanceScore = calculateScore(
    state.playerStats.money,
    state.playerStats.time,
    state.playerStats.energy,
    state.playerStats.rationality
  );

  return (
    <div className="summary-screen">
      <div className="summary-content">
        <h2>第 {state.currentRun} 学期总结</h2>

        <div className="performance-score">
          <h3>本学期表现: <span className={`score-${performanceScore}`}>{performanceScore}</span></h3>
        </div>

        <div className="stats-comparison">
          <h3>资源变化</h3>
          <div>💰 金钱: {state.playerStats.money}</div>
          <div>⏰ 时间: {state.playerStats.time}</div>
          <div>💪 精力: {state.playerStats.energy}</div>
          <div>🧠 理性: {state.playerStats.rationality}</div>
        </div>

        <div className="concept-performance">
          <h3>概念掌握情况</h3>
          {Object.entries(state.playerStats.conceptScores).map(([concept, score]) => (
            <div key={concept} className="concept-score">
              <h4>{getConceptName(concept)}</h4>
              <p>得分: {score} ({score > 0 ? '容易受影响' : score < 0 ? '掌握良好' : '中性'})</p>
              <ConceptExplanation conceptId={concept} score={score} />
            </div>
          ))}
        </div>

        <button onClick={nextRun} className="continue-button">
          {state.currentRun < 3 ? '进入下学期' : '最终总结'}
        </button>
      </div>
    </div>
  );
};

export default RunSummaryScreen;