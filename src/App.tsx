/* src/App.tsx - 游戏主组件 */

import { GameProvider } from './contexts/GameContext';
import GameScreen from './components/GameScreen';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <GameProvider>
      <ErrorBoundary fallback={
        <div className="error-fallback">
          <h2>游戏出现错误</h2>
          <p>请刷新页面重试，或联系开发者</p>
          <button onClick={() => window.location.reload()}>重新加载</button>
        </div>
      }>
        <div className="game-container">
          <GameScreen />
        </div>
      </ErrorBoundary>
    </GameProvider>
  );
}

export default App;