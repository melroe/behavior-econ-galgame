// src/test/FinalTest.ts

import { initialPlayerStats } from '../data/initialState';
import { eventsPool } from '../data/events';
import { characters } from '../data/characters';
import { concepts } from '../data/concepts';
import { selectEventsForRun } from '../utils/eventManager';

console.log('=== 最终功能测试 ===');

// 1. 验证初始状态
console.log('1. 初始状态验证:');
console.log('  - 金钱: ', initialPlayerStats.money, '(期望: 50)');
console.log('  - 时间: ', initialPlayerStats.time, '(期望: 50)');
console.log('  - 精力: ', initialPlayerStats.energy, '(期望: 50)');
console.log('  - 理性: ', initialPlayerStats.rationality, '(期望: 50)');
console.log('  - 概念分数: ', initialPlayerStats.conceptScores);

// 2. 验证数据完整性
console.log('\n2. 数据完整性验证:');
console.log('  - 事件数量: ', eventsPool.length);
console.log('  - 角色数量: ', characters.length);
console.log('  - 概念数量: ', concepts.length);

// 3. 验证事件结构
console.log('\n3. 事件结构验证:');
const hasInvalidEvent = eventsPool.some(event => 
  !event.id || !event.title || !event.description || !event.conceptTag || !event.speakerId || !Array.isArray(event.choices) || event.choices.length < 2
);
console.log('  - 事件数据完整: ', !hasInvalidEvent);

// 4. 验证角色结构
console.log('\n4. 角色结构验证:');
const hasInvalidCharacter = characters.some(char => 
  !char.id || !char.name || !char.role || !char.personality || !char.mainConcepts || !char.sprites
);
console.log('  - 角色数据完整: ', !hasInvalidCharacter);

// 5. 验证概念结构
console.log('\n5. 概念结构验证:');
const hasInvalidConcept = concepts.some(concept => 
  !concept.id || !concept.name || !concept.description
);
console.log('  - 概念数据完整: ', !hasInvalidConcept);

// 6. 验证事件选择函数
console.log('\n6. 事件选择函数验证:');
try {
  const run1Events = selectEventsForRun(1);
  const run2Events = selectEventsForRun(2);
  const run3Events = selectEventsForRun(3);
  
  console.log('  - Run 1 事件数量: ', run1Events.length, '(期望: 5)');
  console.log('  - Run 2 事件数量: ', run2Events.length, '(期望: 5)');
  console.log('  - Run 3 事件数量: ', run3Events.length, '(期望: 5)');
  
  const run1Valid = run1Events.length === 5 && run1Events.every(e => eventsPool.some(poolEvent => poolEvent.id === e.id));
  const run2Valid = run2Events.length === 5 && run2Events.every(e => eventsPool.some(poolEvent => poolEvent.id === e.id));
  const run3Valid = run3Events.length === 5 && run3Events.every(e => eventsPool.some(poolEvent => poolEvent.id === e.id));
  
  console.log('  - 事件选择有效性: ', run1Valid && run2Valid && run3Valid);
} catch (error) {
  console.log('  - 事件选择函数错误: ', error);
}

// 7. 验证概念覆盖
console.log('\n7. 概念覆盖验证:');
const availableConcepts = [...new Set(eventsPool.map(e => e.conceptTag))];
const allCoreConceptsPresent = concepts.every(concept => availableConcepts.includes(concept.id));

console.log('  - 事件中可用概念: ', availableConcepts);
console.log('  - 核心概念完整性: ', allCoreConceptsPresent);

// 8. 验证选择效果结构
console.log('\n8. 选择效果结构验证:');
const hasInvalidChoice = eventsPool.some(event => 
  event.choices.some(choice => 
    !choice.id || !choice.text || !choice.immediateFeedback
  )
);

console.log('  - 选择效果数据完整: ', !hasInvalidChoice);

console.log('\n=== 测试完成 ===');

const allTestsPassed = 
  initialPlayerStats.money === 50 &&
  initialPlayerStats.time === 50 &&
  initialPlayerStats.energy === 50 &&
  initialPlayerStats.rationality === 50 &&
  eventsPool.length > 0 &&
  characters.length > 0 &&
  concepts.length > 0 &&
  !hasInvalidEvent &&
  !hasInvalidCharacter &&
  !hasInvalidConcept &&
  selectEventsForRun(1).length === 5 &&
  selectEventsForRun(2).length === 5 &&
  selectEventsForRun(3).length === 5 &&
  allCoreConceptsPresent &&
  !hasInvalidChoice;

console.log('\n整体测试结果: ', allTestsPassed ? '✅ 全部通过' : '❌ 存在问题');

if (allTestsPassed) {
  console.log('\n🎉 游戏功能测试成功！所有核心功能正常工作。');
} else {
  console.log('\n⚠️  游戏功能测试发现问题，请检查相关组件。');
}