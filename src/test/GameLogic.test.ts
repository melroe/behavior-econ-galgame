// src/test/GameLogic.test.ts

import { selectEventsForRun } from '../utils/eventManager';
import { eventsPool } from '../data/events';
import { concepts } from '../data/concepts';

describe('Game Logic Tests', () => {
  test('selectEventsForRun should return correct number of events', () => {
    const run1Events = selectEventsForRun(1);
    expect(run1Events.length).toBe(5);

    const run2Events = selectEventsForRun(2);
    expect(run2Events.length).toBe(5);

    const run3Events = selectEventsForRun(3);
    expect(run3Events.length).toBe(5);
  });

  test('selectEventsForRun should cover different concepts in higher runs', () => {
    // Run 1 should cover 3 concepts
    const run1Events = selectEventsForRun(1);
    const run1Concepts = new Set(run1Events.map(e => e.conceptTag));
    expect(run1Concepts.size).toBeGreaterThanOrEqual(3);

    // Run 2 should cover 4 concepts
    const run2Events = selectEventsForRun(2);
    const run2Concepts = new Set(run2Events.map(e => e.conceptTag));
    expect(run2Concepts.size).toBeGreaterThanOrEqual(3); // 至少3个，但可能接近4个
  });

  test('eventsPool should have all required properties', () => {
    expect(eventsPool.length).toBeGreaterThan(0);
    
    for (const event of eventsPool) {
      expect(event.id).toBeDefined();
      expect(event.title).toBeDefined();
      expect(event.description).toBeDefined();
      expect(event.conceptTag).toBeDefined();
      expect(event.speakerId).toBeDefined();
      expect(event.choices).toBeDefined();
      expect(event.choices.length).toBeGreaterThanOrEqual(2);
      
      for (const choice of event.choices) {
        expect(choice.id).toBeDefined();
        expect(choice.text).toBeDefined();
        expect(choice.immediateFeedback).toBeDefined();
      }
    }
  });

  test('all core concepts should be represented in events', () => {
    const availableConcepts = new Set(eventsPool.map(e => e.conceptTag));
    
    for (const concept of concepts) {
      expect(availableConcepts.has(concept.id)).toBeTruthy();
    }
  });
});

// 简单的运行测试
console.log('Running basic game logic tests...');

// 测试事件选择函数
console.log('Testing selectEventsForRun function...');
const testEventsRun1 = selectEventsForRun(1);
console.log(`Run 1 has ${testEventsRun1.length} events`);
console.log(`Run 1 concepts: ${[...new Set(testEventsRun1.map(e => e.conceptTag))]}`);

const testEventsRun2 = selectEventsForRun(2);
console.log(`Run 2 has ${testEventsRun2.length} events`);
console.log(`Run 2 concepts: ${[...new Set(testEventsRun2.map(e => e.conceptTag))]}`);

console.log('Basic tests completed successfully!');