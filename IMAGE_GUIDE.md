# 图片资源添加指南

## 图片目录结构

为了显示真实的美少女立绘和场景图片，您需要按以下结构放置图片文件：

```
public/
└── images/
    └── characters/
        ├── senpai_normal.png
        ├── senpai_smile.png
        ├── senpai_serious.png
        ├── kouhai_normal.png
        ├── kouhai_smile.png
        ├── kouhai_embarrassed.png
        ├── club_president_normal.png
        ├── club_president_smile.png
        └── club_president_serious.png
```

## 推荐图片规格

- **角色立绘**: 200x300像素或400x600像素，PNG格式，透明背景
- **场景图片**: 800x400像素或更高分辨率，PNG/JPG格式

## 图片生成建议

您可以使用以下方式获取适合的图片：

### AI图片生成工具
1. **Leonardo.Ai** - 生成动漫风格角色
2. **Stable Diffusion** - 开源AI绘图工具
3. **Midjourney** - 高质量图片生成
4. **通义万相** - 阿里巴巴的AI绘图工具

### 提示词参考
- 理性学姐: "anime girl, college student, serious expression, economics major, 18 years old, school uniform, library background"
- 元气学妹: "anime girl, energetic, cheerful, young college student, bright smile, colorful outfit"
- 稳重社长: "anime girl, student council president, mature appearance, formal clothing, club room setting"

### 图片主题示例
- **classroom_morning**: 清晨教室场景
- **library**: 图书馆学习环境
- **cafeteria**: 食堂或休息区
- **computer_lab**: 计算机实验室
- **student_union_room**: 学生会办公室

## 替换SVG占位图

如果您添加了实际图片，系统会自动使用您提供的图片文件，如果找不到则会回退到SVG占位图。

## 风格要求

- **整体风格**: 日系校园风，清新温暖
- **人物形象**: 健康、日常、非过度性化
- **服装**: 校园/办公室日常服装
- **色彩**: 温暖明亮的色调，符合教育游戏氛围

## 使用外部图片链接

您也可以直接修改 `src/data/characters.ts` 文件中的图片路径，使用外部图片链接：

```javascript
sprites: {
  normal: 'https://external-site.com/images/senpai_normal.png',  // 外部链接
  smile: 'https://external-site.com/images/senpai_smile.png',
  serious: 'https://external-site.com/images/senpai_serious.png',
},
```