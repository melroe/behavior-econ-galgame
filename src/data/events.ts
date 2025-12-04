// src/data/events.ts

import { Event } from '../types/game';

export const eventsPool: Event[] = [
  {
    id: 'event-intro-1',
    title: '开学第一天',
    description: '新学期开始了，理性学姐向你介绍校园生活中的各种决策场景。',
    conceptTag: 'introduction',
    speakerId: 'senpai_rational',
    speakerEmotion: 'normal',
    backgroundId: 'classroom_morning',
    choices: [
      {
        id: 'choice-intro-1',
        text: '认真听学姐的建议',
        effects: { rationality: 5 },
        immediateFeedback: '你选择了理性思考，理性指数+5！'
      },
      {
        id: 'choice-intro-2',
        text: '随意听听，感觉很无聊',
        effects: { time: -3, rationality: -2 },
        immediateFeedback: '你浪费了一些时间，理性指数-2。'
      }
    ]
  },
  {
    id: 'event-loss-aversion-1',
    title: '保险选择',
    description: '学姐告诉你："面对可能的损失时，人们往往更愿意支付额外的费用来避免它。比如，你会为一台价值1000元的平板电脑购买100元的保险吗？"',
    conceptTag: 'loss_aversion',
    speakerId: 'senpai_rational',
    speakerEmotion: 'serious',
    backgroundId: 'library',
    choices: [
      {
        id: 'choice-loss-1',
        text: '买保险，我不能承受任何损失',
        effects: { money: -100, rationality: -3, conceptDelta: { loss_aversion: 1 } },
        immediateFeedback: '你可能被损失厌恶影响了。统计上，这种保险通常不划算。'
      },
      {
        id: 'choice-loss-2',
        text: '不买保险，我理性分析过概率',
        effects: { rationality: 5, conceptDelta: { loss_aversion: -1 } },
        immediateFeedback: '你理性地分析了风险概率，这是明智的决策！'
      }
    ]
  },
  {
    id: 'event-time-discounting-1',
    title: '购买决策',
    description: '元气学妹兴奋地说："我看到一款游戏现在只要30元，立即可以玩！但如果我等一个月，价格会降到20元。"',
    conceptTag: 'time_discounting',
    speakerId: 'kouhai_energetic',
    speakerEmotion: 'normal',
    backgroundId: 'cafeteria',
    choices: [
      {
        id: 'choice-time-1',
        text: '现在就买，我等不及了！',
        effects: { money: -30, conceptDelta: { time_discounting: 1 } },
        immediateFeedback: '你表现出明显的现时偏好，即时满足的诱惑让你忽略了更好的选择。'
      },
      {
        id: 'choice-time-2',
        text: '等等看，一个月后用更少的钱买',
        effects: { money: -20, rationality: 5, conceptDelta: { time_discounting: -1 } },
        immediateFeedback: '你成功抵制了即时满足的诱惑，做出了理性的选择！'
      }
    ]
  },
  {
    id: 'event-anchoring-1',
    title: '购物陷阱',
    description: '在校园商店，你看到一件标价200元的外套，旁边挂着一个标价500元的同类商品。社团长走过来："这个200元的看起来很划算，对吧？"',
    conceptTag: 'anchoring',
    speakerId: 'club_president',
    speakerEmotion: 'serious',
    backgroundId: 'campus_store',
    choices: [
      {
        id: 'choice-anchoring-1',
        text: '确实划算，我买下它',
        effects: { money: -200, conceptDelta: { anchoring: 1 } },
        immediateFeedback: '你可能被锚定效应影响了。200元是否真的划算，应该基于外套本身的价值，而不是与500元的比较。'
      },
      {
        id: 'choice-anchoring-2',
        text: '让我先了解一下市场价格',
        effects: { time: -5, rationality: 5, conceptDelta: { anchoring: -1 } },
        immediateFeedback: '你理性地避免了锚定效应，通过比较市场价格做出决策。'
      }
    ]
  },
  {
    id: 'event-framing-1',
    title: '考试策略',
    description: '学姐告诉你："有这样一个实验：当医生告诉患者手术成功率是90%时，患者更愿意接受手术；但如果告诉患者手术失败率是10%，患者就更不愿意接受。"',
    conceptTag: 'framing',
    speakerId: 'senpai_rational',
    speakerEmotion: 'smile',
    backgroundId: 'classroom_evening',
    choices: [
      {
        id: 'choice-framing-1',
        text: '这很有趣，但我不会被影响',
        effects: { rationality: 5, conceptDelta: { framing: -1 } },
        immediateFeedback: '你意识到了框架效应的存在，这是抵御其影响的第一步。'
      },
      {
        id: 'choice-framing-2',
        text: '听起来确实会有不同感受',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你承认了框架效应的存在，了解这种心理现象对提高决策质量很重要。'
      }
    ]
  },
  {
    id: 'event-sunk-cost-1',
    title: '社团项目',
    description: '你已经为社团项目投入了大量时间和精力，但效果不佳。社团长问你："是否继续投入更多资源？"',
    conceptTag: 'sunk_cost',
    speakerId: 'club_president',
    speakerEmotion: 'serious',
    backgroundId: 'student_union_room',
    choices: [
      {
        id: 'choice-sunk-1',
        text: '继续投入，毕竟已经花了这么多',
        effects: { time: -15, energy: -10, conceptDelta: { sunk_cost: 1 } },
        immediateFeedback: '你可能陷入了沉没成本谬误。过去的投入不应该影响未来的决策。'
      },
      {
        id: 'choice-sunk-2',
        text: '停止投入，重新评估项目价值',
        effects: { rationality: 10, conceptDelta: { sunk_cost: -1 } },
        immediateFeedback: '你正确地区分了过去的投入和未来的收益，做出了理性的决定！'
      }
    ]
  },
  {
    id: 'event-loss-aversion-2',
    title: '投资决策',
    description: '在模拟投资游戏中，你有一个50%的机会获得200元，但也有50%的机会损失100元。元气学妹说："这看起来风险很大！"',
    conceptTag: 'loss_aversion',
    speakerId: 'kouhai_energetic',
    speakerEmotion: 'embarrassed',
    backgroundId: 'computer_lab',
    choices: [
      {
        id: 'choice-loss-2-1',
        text: '不参与，我不想冒任何损失的风险',
        effects: { conceptDelta: { loss_aversion: 1 } },
        immediateFeedback: '你的损失厌恶让你错失了一个期望值为正(50元)的机会。'
      },
      {
        id: 'choice-loss-2-2',
        text: '参与！平均来说还是有利可图的',
        effects: { rationality: 5, conceptDelta: { loss_aversion: -1 } },
        immediateFeedback: '你理性地计算了期望值，没有被损失的恐惧所主导。'
      }
    ]
  },
  {
    id: 'event-time-discounting-2',
    title: '期末复习',
    description: '理性学姐提醒你："现在开始复习和明天开始复习，你觉得差别大吗？"你感觉现在开始会更累，但效果更好。',
    conceptTag: 'time_discounting',
    speakerId: 'senpai_rational',
    speakerEmotion: 'smile',
    backgroundId: 'library_evening',
    choices: [
      {
        id: 'choice-time-2-1',
        text: '明天再开始吧，现在我想放松',
        effects: { energy: 10, time: -5, rationality: -5, conceptDelta: { time_discounting: 1 } },
        immediateFeedback: '你被即时满足所吸引，但可能会在期末承受更大压力。'
      },
      {
        id: 'choice-time-2-2',
        text: '现在开始，以获得更好的成绩',
        effects: { energy: -5, rationality: 5, conceptDelta: { time_discounting: -1 } },
        immediateFeedback: '你克服了现时偏好的诱惑，为长远利益做出了牺牲。'
      }
    ]
  },
  {
    id: 'event-anchoring-2',
    title: '租房选择',
    description: '社团长告诉你："我帮你看了一套月租8000元的公寓，但在同一区域，我找到了一个3000元的房间。第二套是不是很划算？"',
    conceptTag: 'anchoring',
    speakerId: 'club_president',
    speakerEmotion: 'normal',
    backgroundId: 'apartment_building',
    choices: [
      {
        id: 'choice-anchoring-2-1',
        text: '确实划算，比8000便宜那么多！',
        effects: { conceptDelta: { anchoring: 1 } },
        immediateFeedback: '你可能被锚定效应影响了。3000元是否划算，应基于其实际价值和市场平均价格，而不是与8000元的对比。'
      },
      {
        id: 'choice-anchoring-2-2',
        text: '让我先了解这个区域的平均房租',
        effects: { time: -5, rationality: 5, conceptDelta: { anchoring: -1 } },
        immediateFeedback: '你没有被锚定效应所影响，而是基于更客观的标准进行判断。'
      }
    ]
  },
  {
    id: 'event-framing-2',
    title: '成绩公布',
    description: '你考试得了85分。学姐说："不错，你只丢了15分。"元气学妹说："哎呀，你还有15分没拿到。"你有何感受？',
    conceptTag: 'framing',
    speakerId: 'senpai_rational',
    speakerEmotion: 'normal',
    backgroundId: 'classroom',
    choices: [
      {
        id: 'choice-framing-2-1',
        text: '听到两种说法，我确实有不同感受',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你体验了框架效应。同样的信息用不同方式表述会引发不同的情绪反应。'
      },
      {
        id: 'choice-framing-2-2',
        text: '其实都一样，都是85分',
        effects: { rationality: 5, conceptDelta: { framing: -1 } },
        immediateFeedback: '你能够超越表面的表述，认识到实质内容，这是理性思考的体现。'
      }
    ]
  },
  // 增加更多事件
  {
    id: 'event-loss-aversion-3',
    title: '股票投资',
    description: '你持有的一只股票价格下跌了30%。理性学姐建议："现在是止损的好时机，避免更大损失。"但你的第一反应是？',
    conceptTag: 'loss_aversion',
    speakerId: 'senpai_rational',
    speakerEmotion: 'serious',
    backgroundId: 'computer_lab',
    choices: [
      {
        id: 'choice-loss-3-1',
        text: '再等等看，也许会涨回来',
        effects: { money: -10, conceptDelta: { loss_aversion: 1 } },
        immediateFeedback: '你可能被损失厌恶影响，不愿意面对实际损失，反而可能导致更大亏损。'
      },
      {
        id: 'choice-loss-3-2',
        text: '接受损失，卖出止损',
        effects: { rationality: 5, conceptDelta: { loss_aversion: -1 } },
        immediateFeedback: '你能理性面对损失，这是避免更大损失的明智选择。'
      }
    ]
  },
  {
    id: 'event-loss-aversion-4',
    title: '优惠券使用',
    description: '你有一张100元的优惠券，今天是最后一天使用期限，但你暂时不需要任何商品。理性学姐提醒："沉没成本不应影响决策，但未使用的优惠券确实是一种损失。"',
    conceptTag: 'loss_aversion',
    speakerId: 'senpai_rational',
    speakerEmotion: 'smile',
    backgroundId: 'campus_store',
    choices: [
      {
        id: 'choice-loss-4-1',
        text: '无论如何，今天必须花掉，不能浪费',
        effects: { money: -120, energy: -5, conceptDelta: { loss_aversion: 1 } },
        immediateFeedback: '你因为害怕"浪费"优惠券而可能做出不理性的购买决定。'
      },
      {
        id: 'choice-loss-4-2',
        text: '过期就过期吧，不该为了用券而消费',
        effects: { rationality: 5, conceptDelta: { loss_aversion: -1 } },
        immediateFeedback: '你正确地认识到优惠券的价值已经失去，不会影响当前的消费决策。'
      }
    ]
  },
  {
    id: 'event-framing-4',
    title: '考试准备',
    description: '学姐告诉你："这次考试有80%的通过率。"社团长却说："20%的学生会不及格。"你会如何准备？',
    conceptTag: 'framing',
    speakerId: 'senpai_rational',
    speakerEmotion: 'normal',
    backgroundId: 'library',
    choices: [
      {
        id: 'choice-framing-4-1',
        text: '通过率80%？感觉挺容易的，轻松应对',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你对相同的统计数字做出了不同反应，这体现了框架效应。'
      },
      {
        id: 'choice-framing-4-2',
        text: '20%不及格？需要认真准备，避免成为其中之一',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你对相同的统计数字做出了不同反应，这体现了框架效应。'
      },
      {
        id: 'choice-framing-4-3',
        text: '概率是相同的，应基于实际内容准备',
        effects: { rationality: 5, conceptDelta: { framing: -1 } },
        immediateFeedback: '你不受表述方式影响，专注于实际内容。'
      }
    ]
  },
  {
    id: 'event-anchoring-4',
    title: '社团预算',
    description: '社团长说："去年的活动预算是一万元。"你认为今年的预算应该是多少？',
    conceptTag: 'anchoring',
    speakerId: 'club_president',
    speakerEmotion: 'serious',
    backgroundId: 'student_union_room',
    choices: [
      {
        id: 'choice-anchoring-4-1',
        text: '一万元是合理的参考，以此为基础调整',
        effects: { conceptDelta: { anchoring: 1 } },
        immediateFeedback: '你可能被去年的预算数字锚定，影响了客观的预算制定。'
      },
      {
        id: 'choice-anchoring-4-2',
        text: '根据今年的实际需求制定预算，不考虑去年数据',
        effects: { rationality: 5, conceptDelta: { anchoring: -1 } },
        immediateFeedback: '你没有被初始信息影响，而是基于当前实际情况做决策。'
      }
    ]
  },
  {
    id: 'event-time-discounting-4',
    title: '健身计划',
    description: '元气学妹制定了健身计划："今天去健身房，需要投入1小时时间和一定精力，但健康收益是长期的。"',
    conceptTag: 'time_discounting',
    speakerId: 'kouhai_energetic',
    speakerEmotion: 'smile',
    backgroundId: 'cafeteria',
    choices: [
      {
        id: 'choice-time-4-1',
        text: '太累了，明天再去吧',
        effects: { energy: 5, time: 2, rationality: -5, conceptDelta: { time_discounting: 1 } },
        immediateFeedback: '你选择了即时的舒适，放弃了长期健康收益。'
      },
      {
        id: 'choice-time-4-2',
        text: '现在就去，为了长期健康',
        effects: { energy: -8, rationality: 5, conceptDelta: { time_discounting: -1 } },
        immediateFeedback: '你克服了即时满足的诱惑，为长期利益付出努力。'
      }
    ]
  },
  {
    id: 'event-sunk-cost-3',
    title: '选修课程',
    description: '你已经上了三周的选修课，但发现内容完全不符合你的兴趣和专业需求。社团长问你接下来的计划。',
    conceptTag: 'sunk_cost',
    speakerId: 'club_president',
    speakerEmotion: 'normal',
    backgroundId: 'classroom_evening',
    choices: [
      {
        id: 'choice-sunk-3-1',
        text: '已经上了三周，继续上完吧',
        effects: { time: -15, energy: -10, conceptDelta: { sunk_cost: 1 } },
        immediateFeedback: '你被已经投入的时间影响，继续在不适合的方向上投入资源。'
      },
      {
        id: 'choice-sunk-3-2',
        text: '及时调整，选择更适合的课程',
        effects: { rationality: 10, conceptDelta: { sunk_cost: -1 } },
        immediateFeedback: '你正确地将过去投入与未来收益分开考虑。'
      }
    ]
  },
  {
    id: 'event-time-discounting-3',
    title: '健身计划',
    description: '元气学妹说："办张健身卡吧！现在锻炼需要立即付出努力，但好处在未来。"你会怎样决定？',
    conceptTag: 'time_discounting',
    speakerId: 'kouhai_energetic',
    speakerEmotion: 'smile',
    backgroundId: 'cafeteria',
    choices: [
      {
        id: 'choice-time-3-1',
        text: '办卡！但我现在太累了，明天再去',
        effects: { money: -300, time: -2, energy: 5, conceptDelta: { time_discounting: 1 } },
        immediateFeedback: '你被即时满足所影响，选择立即享受轻松，而将有益的未来投资推迟。'
      },
      {
        id: 'choice-time-3-2',
        text: '现在就去锻炼，为了长远健康',
        effects: { energy: -10, rationality: 5, conceptDelta: { time_discounting: -1 } },
        immediateFeedback: '你克服了即时满足的诱惑，为长远利益付出努力。'
      }
    ]
  },
  {
    id: 'event-anchoring-3',
    title: '考试成绩',
    description: '社团长告诉你："这次考试满分是100分，但平均分只有60分。"你得了70分，感觉如何？',
    conceptTag: 'anchoring',
    speakerId: 'club_president',
    speakerEmotion: 'normal',
    backgroundId: 'classroom',
    choices: [
      {
        id: 'choice-anchoring-3-1',
        text: '还不错，比平均分高',
        effects: { conceptDelta: { anchoring: 1 } },
        immediateFeedback: '你可能被平均分这个锚点影响了判断。70分究竟好不好，应该基于其他标准。'
      },
      {
        id: 'choice-anchoring-3-2',
        text: '我应该和满分比较，还有很大提升空间',
        effects: { rationality: 5, conceptDelta: { anchoring: -1 } },
        immediateFeedback: '你没有被平均分锚定，而是使用更合适的参考标准。'
      }
    ]
  },
  {
    id: 'event-framing-3',
    title: '奖学金申请',
    description: '学姐说："这个奖学金有20%的申请成功率。"元气学妹说："这意味着80%的人会失败。"你会申请吗？',
    conceptTag: 'framing',
    speakerId: 'senpai_rational',
    speakerEmotion: 'normal',
    backgroundId: 'library',
    choices: [
      {
        id: 'choice-framing-3-1',
        text: '20%成功率？值得一试！',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你对相同概率的不同表述做出了不同反应，这体现了框架效应。'
      },
      {
        id: 'choice-framing-3-2',
        text: '80%失败率？风险太大，不申请',
        effects: { conceptDelta: { framing: 1 } },
        immediateFeedback: '你对相同概率的不同表述做出了不同反应，这体现了框架效应。'
      },
      {
        id: 'choice-framing-3-3',
        text: '概率是一样的，我基于实际收益决定',
        effects: { rationality: 5, conceptDelta: { framing: -1 } },
        immediateFeedback: '你能超越表述方式的差异，理性分析实际情况。'
      }
    ]
  },
  {
    id: 'event-sunk-cost-2',
    title: '课程选修',
    description: '你已经上了这个选修课一个月，但发现完全不适合自己。社团长问你："还剩两个月的课，要继续上完吗？"',
    conceptTag: 'sunk_cost',
    speakerId: 'club_president',
    speakerEmotion: 'serious',
    backgroundId: 'classroom_evening',
    choices: [
      {
        id: 'choice-sunk-2-1',
        text: '已经交了学费，必须上完',
        effects: { time: -20, energy: -15, conceptDelta: { sunk_cost: 1 } },
        immediateFeedback: '你被沉没成本影响，继续在错误的决策上投入资源。'
      },
      {
        id: 'choice-sunk-2-2',
        text: '及时止损，寻找更适合的课程',
        effects: { rationality: 10, conceptDelta: { sunk_cost: -1 } },
        immediateFeedback: '你正确地将过去的投入与未来的收益分开考虑。'
      }
    ]
  }
];