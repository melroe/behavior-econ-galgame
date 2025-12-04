// src/utils/dialogueGenerator.ts

import { Character } from '../types/game';

// 为每个角色生成符合其性格的对话
export const generateCharacterDialogue = (
  character: Character, 
  concept: string, 
  situation: string
): string => {
  // 基于角色的个性生成对话
  const personality = character.personality.toLowerCase();
  
  // 为不同概念和角色创建对话模板
  const dialogueTemplates: Record<string, Record<string, string[]>> = {
    loss_aversion: {
      '理性冷静': [
        `关于${situation}，从理性角度看，我们应该基于客观概率做决策，而不是被潜在的损失所主导。`,
        `面对可能的损失，人们往往会高估其影响。但实际上，我们需要计算期望值来做出最佳决策。`,
        `在${situation}的情况下，理性分析表明风险是可控的。不要让对损失的恐惧影响你的判断。`
      ],
      '冲动可爱': [
        `啊！${situation}？一想到可能的损失我就害怕，还是稳妥点好！`,
        `损失太可怕了！我可不想冒这个险，宁可错失机会也不能承受损失。`,
        `面对${situation}，我觉得安全最重要，不能有任何闪失！`
      ],
      '稳重成熟': [
        `关于${situation}，风险管理至关重要。考虑潜在损失是明智的做法。`,
        `在${situation}的情况下，我们需要评估风险承受能力，谨慎决策。`,
        `从长远角度看，避免重大损失比追求收益更重要。${situation}需要仔细权衡。`
      ]
    },
    time_discounting: {
      '理性冷静': [
        `对于${situation}，我们需要考虑时间价值。即时满足的诱惑往往让我们忽视长远利益。`,
        `时间折现是行为经济学中的重要概念。短期利益虽诱人，但长远收益更重要。`,
        `在${situation}的问题上，理性决策要求我们克服现时偏好，为未来投资。`
      ],
      '冲动可爱': [
        `啊~${situation}？现在立刻就想要！管它什么未来不未来的，我等不及啦！`,
        `未来太遥远了，我现在就要！${situation}必须马上实现！`,
        `等以后太痛苦了，现在快乐最重要！${situation}我现在就要！`
      ],
      '稳重成熟': [
        `关于${situation}，耐心和长远规划是成功的关键。`,
        `在${situation}的问题上，我建议优先考虑长期影响，而非短期收益。`,
        `时间是宝贵的资源，${situation}需要我们做出战略性考量。`
      ]
    },
    anchoring: {
      '理性冷静': [
        `在${situation}中，我们要注意锚定效应的影响。最初的数字或信息不应影响我们的客观判断。`,
        `对于${situation}，理性分析要求我们基于事实数据，而非初始参考点进行判断。`,
        `锚定效应会误导决策。在${situation}时，应寻找多个参考点进行综合评估。`
      ],
      '冲动可爱': [
        `哇！${situation}？这个价格/数字看起来很不错！`,
        `${situation}，和那个对比起来真的很划算呢！`,
        `这个参考点好有用！${situation}就以它为准吧！`
      ],
      '稳重成熟': [
        `在${situation}的情况下，我们需要独立评估价值，不应被初始信息所影响。`,
        `关于${situation}，我建议收集多方信息，以避免被单一参考点误导。`,
        `锚定效应是常见认知偏差，${situation}需要我们保持客观判断。`
      ]
    },
    framing: {
      '理性冷静': [
        `对于${situation}，同样信息的不同表述会影响我们的决策。需要透过表象看本质。`,
        `框架效应意味着${situation}的描述方式会影响我们的判断，我们应该关注实际内容。`,
        `在${situation}的问题上，我们需要识别可能的框架偏差，做出客观评估。`
      ],
      '冲动可爱': [
        `${situation}？嗯...从这个角度看感觉很好！`,
        `哎呀，换个说法感觉完全不同了！${situation}原来是这样！`,
        `描述方式真的会影响我！${situation}让我感觉不太一样。`
      ],
      '稳重成熟': [
        `在${situation}的决策中，表述方式可能影响判断，我们需要关注实质内容。`,
        `关于${situation}，建议从多角度了解信息，避免框架偏差。`,
        `${situation}的呈现方式可能有倾向性，建议获取全面信息。`
      ]
    },
    sunk_cost: {
      '理性冷静': [
        `关于${situation}，过去的投入不应该影响当前决策。我们应该基于未来收益做选择。`,
        `沉没成本不应影响我们的决策。${situation}需要考虑的是未来的价值。`,
        `对于${situation}，理性原则是忽略不可收回的成本，只考虑未来收益。`
      ],
      '冲动可爱': [
        `已经投入这么多，怎么能放弃${situation}呢？`,
        `${situation}不能前功尽弃！我得坚持到底！`,
        `之前的努力不能白费，${situation}必须继续！`
      ],
      '稳重成熟': [
        `在${situation}的问题上，重要的是未来价值，而非过去的投入。`,
        `关于${situation}，建议重新评估当前形势，适时调整策略。`,
        `过去的投入是沉没成本，${situation}的决策应基于未来前景。`
      ]
    }
  };
  
  // 确定角色的个性类别
  let category = '理性冷静';
  if (personality.includes('冲动') || personality.includes('可爱')) {
    category = '冲动可爱';
  } else if (personality.includes('稳重') || personality.includes('成熟')) {
    category = '稳重成熟';
  }
  
  // 获取对话选项
  const templates = dialogueTemplates[concept]?.[category] || [`关于${situation}，这是一个重要的决策点。`];
  
  // 随机返回一个对话
  const randomIndex = Math.floor(Math.random() * templates.length);
  return templates[randomIndex];
};