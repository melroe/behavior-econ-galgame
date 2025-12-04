// src/data/characters.ts

import { Character } from '../types/game';

export const characters: Character[] = [
  {
    id: 'senpai_rational',
    name: '理性学姐',
    role: '经济学专业',
    personality: '理性冷静，善于分析，偶尔会用专业术语解释现象',
    mainConcepts: ['loss_aversion', 'sunk_cost'],
    sprites: {
      normal: '/images/characters/senpai_normal.png',
      smile: '/images/characters/senpai_smile.png',
      serious: '/images/characters/senpai_serious.png',
    },
    dialogueExcerpts: {
      'greeting': ['你好，今天我们一起学习行为经济学吧。', '准备好挑战你的思维方式了吗？', '理性思考是做出好决策的基础。'],
      'loss_aversion': ['损失厌恶让我们过度关注可能的损失，而忽视了概率和期望值。', '我们需要基于数据而非情绪做决策。', '记住，避免损失的倾向有时会让我们错失机会。'],
      'sunk_cost': ['沉没成本不应影响未来决策，过去的投入已经无法收回。', '明智的决策者会忽略沉没成本，只看未来收益。', '及时止损是理性行为，不要因为已投入而继续错误路径。'],
      'time_discounting': ['时间折扣让我们高估即时奖励，低估未来收益。', '长远规划需要克服现时偏好的影响。', '未来的你感谢现在做出牺牲的你。'],
      'framing': ['框架效应让我们对相同的客观信息做出不同反应。', '保持客观，不要被表述方式影响判断。', '同样的事情，不同说法可能完全改变认知。'],
      'anchoring': ['锚定效应使我们过度依赖初始信息。', '独立思考，不要被第一个数字或观点影响。', '多角度评估，避免被单一参考点束缚。']
    }
  },
  {
    id: 'kouhai_energetic',
    name: '元气学妹',
    role: '活泼开朗',
    personality: '冲动但可爱，容易受到即刻满足的诱惑',
    mainConcepts: ['time_discounting'],
    sprites: {
      normal: '/images/characters/kouhai_normal.png',
      smile: '/images/characters/kouhai_smile.png',
      embarrassed: '/images/characters/kouhai_embarrassed.png',
    },
    dialogueExcerpts: {
      'greeting': ['学姐好！今天玩什么有趣的游戏呀？', '哇，学姐你懂好多，快教教我！', '决策？只要感觉对就行啦！'],
      'loss_aversion': ['损失好可怕，我什么都不想失去！', '风险太大了，我宁愿稳妥一点。', '万一失败了怎么办，想想就害怕。'],
      'sunk_cost': ['投入了这么多，不能半途而废！', '前功尽弃太可惜了，我要坚持到底！', '已经努力了这么久了，必须看到结果。'],
      'time_discounting': ['现在就要！我不要等以后！', '未来太遥远了，我只关注现在！', '快乐要及时享受，不能拖延！'],
      'framing': ['哎呀，这么说好像很有道理！', '换个说法感觉就不一样了呢！', '原来如此，我之前没想到这一点。'],
      'anchoring': ['这个价格好便宜/贵！', '和那个比较起来真的很划算！', '第一个看到的就是标准啦！']
    }
  },
  {
    id: 'club_president',
    name: '稳重社长',
    role: '学生会干部',
    personality: '稳重成熟，注重风险控制和长远规划',
    mainConcepts: ['framing', 'anchoring'],
    sprites: {
      normal: '/images/characters/club_president_normal.png',
      serious: '/images/characters/club_president_serious.png',
      smile: '/images/characters/club_president_smile.png',
    },
    dialogueExcerpts: {
      'greeting': ['欢迎参加今天的决策训练，我将引导你进行理性思考。', '在做决策前，请先全面了解情况。', '学生会的经验告诉我，规划和风险控制很重要。'],
      'loss_aversion': ['风险控制是必要的，但不应过度规避合理风险。', '我们需要在风险和收益之间找到平衡点。', '评估风险时，要基于客观数据而非主观感受。'],
      'sunk_cost': ['项目评估应基于未来价值，而非历史投入。', '适时调整策略，避免在错误方向上继续投入。', '重新评估当前形势，做出最优决策。'],
      'time_discounting': ['短期利益需要与长远规划相平衡。', '可持续发展比一时的收益更重要。', '战略眼光是成功决策的关键。'],
      'framing': ['信息的呈现方式可能影响判断，要注意客观分析。', '多角度了解信息，避免被单一视角误导。', '全面收集信息，做出明智判断。'],
      'anchoring': ['独立评估事物的真实价值，避免受初始信息影响。', '多方比较，不要被第一个参考点束缚。', '客观评估，避免锚定效应。']
    }
  }
];