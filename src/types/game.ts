// src/types/game.ts

// 角色
export interface Character {
  id: string; // 如 "senpai_rational"
  name: string; // 如 "理性学姐"
  role: string; // 简短角色标签
  personality: string; // 性格描述，用于生成对白口吻
  mainConcepts: string[]; // 关联的行为经济学概念
  sprites: {
    normal: string;
    smile?: string;
    serious?: string;
    embarrassed?: string;
    [key: string]: string | undefined; // 允许扩展更多表情
  };
  dialogueExcerpts?: {
    [key: string]: string[]; // 对话摘录，按主题分类
  };
}

// 玩家状态
export interface PlayerStats {
  money: number;
  time: number;
  energy: number;
  rationality: number;
  conceptScores: Record<string, number>;
}

// 事件选项
export interface Choice {
  id: string;
  text: string;
  effects: {
    money?: number;
    time?: number;
    energy?: number;
    rationality?: number;
    conceptDelta?: Record<string, number>;
  };
  immediateFeedback: string;
}

// 事件
export interface Event {
  id: string;
  title: string;
  description: string;
  conceptTag: string;
  runRecommended?: number;
  speakerId: string;           // 当前主说话角色 id，对应 Character.id
  speakerEmotion?: string;     // 如 "normal" | "smile" | "serious"
  backgroundId?: string;       // 背景图 id，如 "classroom_morning"
  choices: Choice[];
}

// 游戏配置
export interface GameConfig {
  runsCount: number;
  eventsPerRun: number;
  eventsPool: Event[];
  concepts: ConceptDefinition[];
  characters: Character[];      // 新增角色列表
  backgrounds?: Record<string, string>; // 背景图资源映射，可选
}

export interface ConceptDefinition {
  id: string;
  name: string;
  description: string;
}