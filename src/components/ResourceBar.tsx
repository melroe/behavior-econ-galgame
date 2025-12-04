// src/components/ResourceBar.tsx

import React from 'react';

interface ResourceBarProps {
  money: number;
  time: number;
  energy: number;
  rationality: number;
  currentRun: number;
  currentEventIndex: number;
}

const ResourceBar: React.FC<ResourceBarProps> = ({ 
  money, 
  time, 
  energy, 
  rationality, 
  currentRun, 
  currentEventIndex 
}) => {
  // 将数值转换为百分比显示
  const getResourcePercentage = (value: number) => {
    return `${value}%`;
  };

  // 获取资源条的颜色
  const getResourceColor = (value: number) => {
    if (value > 70) return '#4caf50'; // 绿色
    if (value > 30) return '#ff9800'; // 橙色
    return '#f44336'; // 红色
  };

  return (
    <div className="resource-bar">
      <div className="resource-item">
        <div className="resource-label">💰 金钱</div>
        <div className="resource-value">{money}</div>
        <div className="resource-bar-visual">
          <div 
            className="resource-bar-fill" 
            style={{ 
              width: getResourcePercentage(money), 
              backgroundColor: getResourceColor(money) 
            }}
          ></div>
        </div>
      </div>
      
      <div className="resource-item">
        <div className="resource-label">⏰ 时间</div>
        <div className="resource-value">{time}</div>
        <div className="resource-bar-visual">
          <div 
            className="resource-bar-fill" 
            style={{ 
              width: getResourcePercentage(time), 
              backgroundColor: getResourceColor(time) 
            }}
          ></div>
        </div>
      </div>
      
      <div className="resource-item">
        <div className="resource-label">💪 精力</div>
        <div className="resource-value">{energy}</div>
        <div className="resource-bar-visual">
          <div 
            className="resource-bar-fill" 
            style={{ 
              width: getResourcePercentage(energy), 
              backgroundColor: getResourceColor(energy) 
            }}
          ></div>
        </div>
      </div>
      
      <div className="resource-item">
        <div className="resource-label">🧠 理性</div>
        <div className="resource-value">{rationality}</div>
        <div className="resource-bar-visual">
          <div 
            className="resource-bar-fill" 
            style={{ 
              width: getResourcePercentage(rationality), 
              backgroundColor: getResourceColor(rationality) 
            }}
          ></div>
        </div>
      </div>
      
      <div className="run-info">
        <span>第 {currentRun} 学期 · 事件 {currentEventIndex}/5</span>
      </div>
    </div>
  );
};

export default ResourceBar;