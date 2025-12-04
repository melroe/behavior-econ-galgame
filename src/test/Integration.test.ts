// src/test/Integration.test.ts

import { initialPlayerStats } from '../data/initialState';
import { eventsPool } from '../data/events';
import { characters } from '../data/characters';

console.log('=== 游戏集成测试 ===');

// 测试初始状态
console.log('1. 测试初始状态...');
console.log('初始金钱:', initialPlayerStats.money);
console.log('初始时间:', initialPlayerStats.time);
console.log('初始精力:', initialPlayerStats.energy);
console.log('初始理性:', initialPlayerStats.rationality);

// 验证事件数据完整性
console.log('\n2. 验证事件数据...');
console.log('总事件数:', eventsPool.length);
console.log('事件数据完整:', 
  eventsPool.every(event => 
    event.id && 
    event.title && 
    event.description && 
    event.conceptTag && 
    event.speakerId && 
    Array.isArray(event.choices) && 
    event.choices.length >= 2
  )
);

// 验证角色数据
console.log('\n3. 验证角色数据...');
console.log('角色数量:', characters.length);
characters.forEach((char, index) => {
  console.log(`角色${index + 1}:`, char.name, '- 情绪图片:', !!char.sprites.normal);
});

// 测试事件概念覆盖
console.log('\n4. 测试概念覆盖...');
const allConcepts = ['loss_aversion', 'framing', 'anchoring', 'time_discounting', 'sunk_cost'];
const eventsByConcept: Record<string, number> = {};
allConcepts.forEach(concept => {
  eventsByConcept[concept] = eventsPool.filter(e => e.conceptTag === concept).length;
});
console.log('各概念事件数:', eventsByConcept);

// 测试选择效果
console.log('\n5. 测试选择效果...');
const sampleEvent = eventsPool[0];
if (sampleEvent && sampleEvent.choices && sampleEvent.choices[0]) {
  const sampleChoice = sampleEvent.choices[0];
  console.log('样本选择效果:', sampleChoice.effects);
  console.log('样本反馈信息:', sampleChoice.immediateFeedback);
}

console.log('\n=== 集成测试完成 ===');