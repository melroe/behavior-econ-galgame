// src/data/concepts.ts

import { ConceptDefinition } from '../types/game';

export const concepts: ConceptDefinition[] = [
  {
    id: 'loss_aversion',
    name: '损失厌恶',
    description: '人们对损失的感受比对同等收益的感受更强烈'
  },
  {
    id: 'framing',
    name: '框架效应',
    description: '同一信息的不同表述方式会影响人们的决策'
  },
  {
    id: 'anchoring',
    name: '锚定效应',
    description: '初始信息对后续判断产生过度影响的认知偏差'
  },
  {
    id: 'time_discounting',
    name: '时间折扣',
    description: '人们对即时奖励的偏好胜过未来更大的奖励'
  },
  {
    id: 'sunk_cost',
    name: '沉没成本谬误',
    description: '因已投入资源而继续不合理投资的决策错误'
  }
];