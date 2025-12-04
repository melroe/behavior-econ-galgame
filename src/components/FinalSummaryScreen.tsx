// src/components/FinalSummaryScreen.tsx

import React from 'react';
import { useGame } from '../contexts/GameContext';
import ConceptExplanation from './ConceptExplanation';
import { getConceptName } from '../utils/eventManager';

// 计算总评分的辅助函数
const calculateFinalScore = (money: number, time: number, energy: number, rationality: number): string => {
  const average = (money + time + energy + rationality) / 4;

  if (average >= 80) return '优秀';
  if (average >= 60) return '良好';
  if (average >= 40) return '中等';
  return '需要改进';
};

const FinalSummaryScreen: React.FC = () => {
  const { state, dispatch } = useGame();

  const restartGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  // 计算最终评分
  const finalScore = calculateFinalScore(
    state.playerStats.money,
    state.playerStats.time,
    state.playerStats.energy,
    state.playerStats.rationality
  );

  return (
    <div className="summary-screen">
      <div className="summary-content">
        <h2>游戏结束！最终总结</h2>

        <div className="final-performance-score">
          <h3>最终表现: <span className={`score-${finalScore}`}>{finalScore}</span></h3>
        </div>

        <div className="final-stats">
          <h3>最终资源</h3>
          <div>💰 金钱: {state.playerStats.money}</div>
          <div>⏰ 时间: {state.playerStats.time}</div>
          <div>💪 精力: {state.playerStats.energy}</div>
          <div>🧠 理性: {state.playerStats.rationality}</div>
        </div>
        <div className="concept-analysis">
          <h3>行为经济学概念掌握情况</h3>
          {Object.entries(state.playerStats.conceptScores).map(([concept, score]) => (
            <div key={concept} className="concept-score">
              <h4>{getConceptName(concept)}</h4>
              <p>得分: {score} ({score > 0 ? '容易受影响' : score < 0 ? '掌握良好' : '中性'})</p>
              <ConceptExplanation conceptId={concept} score={score} />
            </div>
          ))}
        </div>
        <button onClick={restartGame} className="restart-button">重新开始</button>
      </div>
    </div>
  );
};

export default FinalSummaryScreen;