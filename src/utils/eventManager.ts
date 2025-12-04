// src/utils/eventManager.ts

import { Event } from '../types/game';
import { eventsPool } from '../data/events';
import { concepts } from '../data/concepts';

// 根据run推荐和概念覆盖选择事件
export const selectEventsForRun = (runNumber: number, availableEvents: Event[] = eventsPool): Event[] => {
  // 根据run数确定要覆盖的概念数量
  // 第1run: 3个概念, 第2run: 4个概念, 第3run: 5个概念
  const conceptsToCover = Math.min(3 + runNumber - 1, 5);
  
  // 按概念分组事件
  const eventsByConcept: Record<string, Event[]> = {};
  concepts.forEach(concept => {
    eventsByConcept[concept.id] = availableEvents.filter(event => event.conceptTag === concept.id);
  });
  
  // 随机打乱概念数组
  const shuffledConcepts = [...concepts].sort(() => Math.random() - 0.5);
  
  // 选择事件，确保覆盖指定数量的概念
  const selectedEvents: Event[] = [];
  const selectedConcepts = new Set<string>();
  
  // 优先选择不同概念的事件
  for (const concept of shuffledConcepts) {
    if (selectedConcepts.size >= conceptsToCover) break;
    
    const conceptEvents = eventsByConcept[concept.id];
    if (conceptEvents && conceptEvents.length > 0) {
      const randomEvent = conceptEvents[Math.floor(Math.random() * conceptEvents.length)];
      selectedEvents.push(randomEvent);
      selectedConcepts.add(concept.id);
    }
  }
  
  // 如果选择的事件不够5个，添加其他事件填充
  const remainingSlots = 5 - selectedEvents.length;
  if (remainingSlots > 0) {
    const unusedEvents = availableEvents.filter(event => 
      !selectedEvents.some(selected => selected.id === event.id)
    );
    
    for (let i = 0; i < remainingSlots && i < unusedEvents.length; i++) {
      selectedEvents.push(unusedEvents[i]);
    }
  }
  
  // 最后打乱事件顺序
  return selectedEvents.sort(() => Math.random() - 0.5);
};

// 获取概念名称
export const getConceptName = (conceptId: string): string => {
  const concept = concepts.find(c => c.id === conceptId);
  return concept ? concept.name : conceptId;
};

// 获取概念描述
export const getConceptDescription = (conceptId: string): string => {
  const concept = concepts.find(c => c.id === conceptId);
  return concept ? concept.description : '';
};