// src/components/MenuScreen.tsx

import React from 'react';
import { useGame } from '../contexts/GameContext';

const MenuScreen: React.FC = () => {
  const { dispatch } = useGame();

  const startGame = () => {
    dispatch({ type: 'START_GAME' });
  };

  return (
    <div className="menu-screen">
      <h1>决策者训练营</h1>
      <p>在校园生活中体验行为经济学的奥秘</p>
      <button onClick={startGame} className="start-button">开始游戏</button>
    </div>
  );
};

export default MenuScreen;