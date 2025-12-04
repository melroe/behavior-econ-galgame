// src/data/gameConfig.ts

import { GameConfig } from '../types/game';
import { eventsPool } from './events';
import { characters } from './characters';
import { concepts } from './concepts';

export const gameConfig: GameConfig = {
  runsCount: 3,
  eventsPerRun: 5,
  eventsPool: eventsPool,
  concepts: concepts,
  characters: characters,
  backgrounds: {
    'classroom_morning': 'linear-gradient(to bottom, #a1c4fd, #c2e9fb)',
    'library': 'linear-gradient(to bottom, #d4cddc, #f5e9f7)',
    'cafeteria': 'linear-gradient(to bottom, #f8cdda, #fbc2eb)',
    'campus_store': 'linear-gradient(to bottom, #c3abff, #a2e1ff)',
    'classroom_evening': 'linear-gradient(to bottom, #8a94a8, #4a5568)',
    'student_union_room': 'linear-gradient(to bottom, #ffd166, #06d6a0)',
    'computer_lab': 'linear-gradient(to bottom, #aef3de, #6a89cc)',
    'library_evening': 'linear-gradient(to bottom, #5d4e75, #1e3d59)',
    'apartment_building': 'linear-gradient(to bottom, #d7ccc8, #ffccbc)',
    'classroom': 'linear-gradient(to bottom, #a1c4fd, #c2e9fb)',
  }
};