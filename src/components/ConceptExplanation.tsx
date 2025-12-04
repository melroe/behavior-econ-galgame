// src/components/ConceptExplanation.tsx

import React from 'react';
import { concepts } from '../data/concepts';
import { getConceptName, getConceptDescription } from '../utils/eventManager';

interface ConceptExplanationProps {
  conceptId: string;
  score?: number;
}

const ConceptExplanation: React.FC<ConceptExplanationProps> = ({ conceptId, score }) => {
  const concept = concepts.find(c => c.id === conceptId);
  
  if (!concept) {
    return null;
  }

  const scoreStatus = score !== undefined 
    ? score > 0 
      ? '容易受影响' 
      : score < 0 
        ? '掌握良好' 
        : '中性'
    : '未知';

  return (
    <div className="concept-explanation">
      <h4>{concept.name}</h4>
      <p><strong>定义:</strong> {concept.description}</p>
      {score !== undefined && (
        <p><strong>你的掌握情况:</strong> {scoreStatus} (得分: {score})</p>
      )}
      <div className="concept-example">
        <strong>例子:</strong>
        <p>
          {conceptId === 'loss_aversion' && '当面临可能的损失时，人们往往比面对同等收益时更加敏感。例如，丢失100元带来的痛苦感通常大于获得100元带来的快乐感。'}
          {conceptId === 'framing' && '同一信息的不同表述方式会影响人们的决策。例如，描述手术成功率90%比描述手术失败率10%更能让患者接受手术。'}
          {conceptId === 'anchoring' && '人们在做决策时过度依赖最先获得的信息（锚点）。例如，在商店看到一件原价500元现价200元的商品，可能会认为很划算，但实际上200元可能仍然偏高。'}
          {conceptId === 'time_discounting' && '人们对即时奖励的偏好胜过未来更大的奖励。例如，选择现在获得100元而不是一年后获得120元。'}
          {conceptId === 'sunk_cost' && '因已经投入的时间、金钱或精力而继续不合理投资的决策错误。例如，继续观看一部不喜欢的电影只因为已经看了半小时。'}
        </p>
      </div>
    </div>
  );
};

export default ConceptExplanation;