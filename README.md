# 行为经济学学习小游戏 (决策者训练营)

## 项目概述

这是一个基于Web的文字冒险游戏，通过校园生活场景帮助玩家理解和体验行为经济学概念。

### 学习目标
- 损失厌恶 (Loss Aversion)
- 框架效应 (Framing Effect) 
- 锚定效应 (Anchoring)
- 时间折扣 / 现时偏好 (Time Discounting)
- 沉没成本谬误 (Sunk Cost Fallacy)

### 游戏特点
- 日系美少女 galgame + 轻度 roguelike 风格
- 3个学期（Runs），每个学期5个事件
- 与不同角色互动学习行为经济学
- 实时反馈和总结报告

## 技术栈

- React + TypeScript + Vite
- React Context 状态管理
- 响应式 CSS 设计
- 模块化组件架构

## 目录结构

```
src/
├── components/          # React 组件
├── contexts/           # React Contexts
├── data/               # 游戏数据
├── types/              # TypeScript 类型定义
├── utils/              # 工具函数
├── test/               # 测试文件
├── assets/             # 静态资源
│   └── characters/     # 角色立绘
└── App.tsx             # 主应用组件
```

## 安装和运行

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 构建生产版本

```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview
```

### 运行测试

```bash
# 运行功能测试
npm run test
```

## 游戏玩法

1. 开始游戏后进入第一个学期
2. 阅读场景描述并选择行动选项
3. 角色会解释你的选择涉及的行为经济学概念
4. 每个学期结束时查看总结报告
5. 完成3个学期获得最终学习报告

## 核心组件

### GameContext
- 管理全局游戏状态
- 处理游戏流程逻辑

### 事件系统
- 管理决策场景
- 实现概念覆盖算法

### UI组件
- 资源条：显示玩家状态
- 角色立绘：显示当前说话角色
- 反馈弹窗：解释选择结果

## 优化特性

- React.memo 性能优化
- useCallback 避免重渲染
- 错误边界处理
- 硬件加速渲染
- 模块化数据结构

## 部署

构建后的文件位于 `dist/` 目录，可部署到任何静态文件服务器。

例如使用 Vercel、Netlify 或 GitHub Pages。

## 开发扩展

### 添加新事件
在 `src/data/events.ts` 中添加新的事件对象

### 添加新角色
在 `src/data/characters.ts` 中定义新角色信息

### 添加新概念
在 `src/data/concepts.ts` 中定义概念，然后创建相关事件

## 测试验证

项目包含多个测试文件验证：
- 游戏逻辑
- 数据完整性
- 性能指标
- 组件交互

运行 `npm run test` 执行验证。