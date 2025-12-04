# 行为经济学学习小游戏规格文档（Game Spec）

## 1. 项目概述

- 项目名称：决策者训练营（Behavior Lab）
- 形式：Web 端文字冒险 + 轻度 roguelike 元素
- 技术栈（前端单体项目）：
  - React + TypeScript + Vite
  - 状态管理：React 内部状态（必要时可用简单的 context）
  - UI：基础 HTML/CSS + 简单自定义组件（不依赖大型 UI 框架）

### 1.1 目标

通过多轮“人生/学期”决策场景，让玩家在轻量的 galgame/闯关体验中，直观感受并理解以下行为经济学概念：

- 损失厌恶（Loss Aversion）
- 框架效应（Framing Effect）
- 锚定效应（Anchoring）
- 时间折扣 / 现时偏好（Time Discounting）
- 沉没成本谬误（Sunk Cost Fallacy）

### 1.2 难度定位

- 内容：约 3 个“周期”（Run），每个周期包含 5 个事件（共 15+ 事件模板，部分随机抽取）。
- 系统：有基础资源管理（如：金钱、时间、精力），事件选择影响资源与隐藏“理性指数”。
- 教学：每个事件结束后提供简短即时反馈；每个周期结束提供总结与概念解释。

目标是**第一版可以完整跑通一局游戏**，之后方便扩展事件数量和机制。
### 1.3 美少女风格与世界观设定

- 整体风格：日系校园 + 轻职场的美少女风格，偏温柔/清新，而不是搞笑夸张。
- 角色定位：几位核心女主分别代表或擅长不同的行为经济学主题：
  - 角色 A：理性系学姐 —— 擅长解释「损失厌恶」「沉没成本」等概念。
  - 角色 B：元气学妹 —— 常常冲动消费，用来演示「时间折扣」「现时偏好」。
  - 角色 C：稳重社团长 —— 经常强调风险管理，与「框架效应」「锚定效应」相关。
  - （后续可扩展更多角色）

- 教学节奏：
  - 玩家在剧情中与不同角色互动、做选择；
  - 每当触发某个行为偏差，当前角色会以轻松口吻解释背后的行为经济学概念。
- 立绘与背景：
  - 第一版使用占位图 / 简单插画（可用本地静态图片）；
  - 代码层面预留角色立绘、表情状态、背景图的字段。
- 限制说明：
  - 人物形象以「健康、日常、非过度性化」为原则，服装为日常校园/办公室风。

---

## 2. 游戏结构与流程

### 2.1 周期（Run）

- 一个 Run 代表一个“学期/项目周期”：
  - 开始时给出玩家初始资源与目标（例如：保持健康、通过考试、控制支出）。
  - 每个 Run 包含 5 个事件（Event），按顺序发生。
  - 事件从预先定义的事件池中按规则随机抽取，保证每局至少覆盖 3–5 个不同的行为经济学概念。

- 游戏整体流程：
  1. 主菜单 → 开始游戏
  2. Run1（5 个事件）→ 总结
  3. Run2（5 个事件）→ 总结
  4. Run3（5 个事件）→ 最终总结 + 学习报告

### 2.2 事件（Event）

- 每个事件是一个决策场景，包含：
  - 场景描述文本
  - 关联的行为经济学概念标签（如 `loss_aversion`, `framing`）
  - 2–3 个玩家可选选项（Choice）
  - 每个选项对应的：
    - 资源变化
    - “理性指数”变化
    - 解释文本（用于即时反馈）

- 事件可以按“场景类型”大致分组，例如：
  - 金钱与投资
  - 学习与拖延
  - 关系与承诺
  - 项目与沉没成本

---

## 3. 状态与资源设计

### 3.1 玩家资源

基础资源（示例，可调整）：

- `money`：金钱（0–100）
- `time`：可支配时间（0–100）
- `energy`：精力/健康（0–100）
- `rationality`：理性指数（0–100，用于衡量整体是否接近“行为经济学推荐做法”）

规则建议：

- 初始：money=50, time=50, energy=50, rationality=50
- 资源在每次选择后更新，显示在界面顶部状态栏。
- 超出边界时限制在 [0, 100]。

### 3.2 概念掌握度（可选，第一版可以简单）

可预留一个结构记录玩家对各概念的表现：

- 如：`conceptScores: { loss_aversion: number; framing: number; anchoring: number; ... }`
- 在事件中根据玩家选择累积加分/减分，用于周期/最终总结中反馈玩家在哪些概念上“容易犯错”。

---

## 4. 教学内容与关卡映射

### 4.1 行为经济学概念列表（第一版）

1. 损失厌恶（Loss Aversion）
   - 场景示例：面对“小概率大损失”和“确定小损失”的选择。
2. 框架效应（Framing Effect）
   - 场景示例：同一结果，用“获益框架”与“损失框架”描述，引导玩家做出不同选择。
3. 锚定效应（Anchoring）
   - 场景示例：先看到一个“明显偏高”的价格/数字，再进行评估。
4. 时间折扣 / 现时偏好（Time Discounting）
   - 场景示例：现在拿到小奖励 vs 未来拿到更大奖励。
5. 沉没成本谬误（Sunk Cost）
   - 场景示例：已经投入很多时间/钱，但项目明显无望，是否继续投入。

### 4.2 每个事件的教学元素

对于每个事件模板，需要设计：

- `conceptTag`: 行为经济学概念标签
- `explanationShort`: 玩家做出选择后，立刻显示的简短反馈（1–2 句）
- `explanationLong`: 周期总结时用于更系统的概念解释（可以复用）。

---

## 5. UI 与交互设计（中等程度）

### 5.1 布局（单页面，galgame 风）

- 顶部：状态栏
  - 显示 money / time / energy / rationality
  - 当前 Run 与事件进度（例如「第 1 学期 · 事件 3 / 5」）

- 中部：场景区
  - 背景图（教室、自习室、咖啡馆等）
  - 左/右侧展示当前说话角色的立绘（可根据表情状态切换不同图片）

- 底部：对话与选项区
  - 对话框：
    - 左侧显示当前角色名称（学姐/学妹/社团长等）
    - 中间显示对白文本（包含剧情和教学解释）
  - 选项按钮：
    - 对话框下方显示 2–3 个可点击选项，每个选项对应不同决策。

- 弹层：
  - 即时反馈弹层继续保留，但可以以「角色解说框」形式出现：
    - 由对应角色用轻松口吻解释「你刚刚踩到了哪个行为偏差」。
### 5.2 基本交互流程

1. 进入事件 → 显示场景描述 + 选项按钮
2. 玩家点击一个选项：
   - 更新资源 & 概念得分
   - 弹出即时反馈（解释该选择对应的行为经济学现象）
3. 玩家关闭反馈弹层 → 进入下一个事件
4. 完成某个 Run 的所有事件后 → 显示 Run 总结：
   - 展示资源变化曲线/简单对比
   - 提示玩家在哪些概念上表现“理性”或“有偏差”
5. 第 3 个 Run 结束后 → 最终总结页面：
   - 简要罗列所有概念及玩家表现
   - 给出复习建议

---

## 6. 数据结构规范（TypeScript 接口草案）

> 注意：这里是逻辑结构，具体实现时可以放在 `src/types/game.ts`，事件数据可定义为 JSON 文件。

`// 角色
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
}

// 玩家状态（在原有基础上，无需大改）
export interface PlayerStats {
  money: number;
  time: number;
  energy: number;
  rationality: number;
  conceptScores: Record<string, number>;
}

// 事件选项（可复用原版）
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

// 事件（新增 speaker / 立绘 / 背景）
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

