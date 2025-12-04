// src/components/EnhancedFeedbackModal.tsx

import React, { useEffect, useCallback } from 'react';
import { getConceptName, getConceptDescription } from '../utils/eventManager';
import { characters } from '../data/characters';
import CharacterSprite from './CharacterSprite';

interface EnhancedFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  conceptName?: string;
  speakerName?: string;
  speakerSprite?: string;
  emotion?: string;
  choiceEffect?: any;
}

const EnhancedFeedbackModal: React.FC<EnhancedFeedbackModalProps> = ({
  isOpen,
  onClose,
  message,
  conceptName,
  speakerName,
  speakerSprite,
  emotion = 'normal',
  choiceEffect
}) => {
  useEffect(() => {
    // 当模态框打开时，禁止背景滚动
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // 组件卸载时恢复滚动
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // 使用useCallback优化事件处理函数
  const handleOverlayClick = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).classList.contains('modal-overlay')) {
      onClose();
    }
  }, [onClose]);

  if (!isOpen) return null;

  // 获取概念详细信息
  const conceptDetails = conceptName
    ? {
        name: getConceptName(conceptName),
        description: getConceptDescription(conceptName)
      }
    : null;

  // 获取说话角色的对话摘录
  const speakerCharacter = characters.find(c => c.name === speakerName);
  const relatedDialogue = speakerCharacter?.dialogueExcerpts?.[conceptName || 'greeting']?.[0] || '';

  // 优化效果显示
  const EffectList = React.memo(() => (
    <ul>
      {choiceEffect.money !== undefined && (
        <li>💰 金钱: {choiceEffect.money > 0 ? '+' : ''}{choiceEffect.money}</li>
      )}
      {choiceEffect.time !== undefined && (
        <li>⏰ 时间: {choiceEffect.time > 0 ? '+' : ''}{choiceEffect.time}</li>
      )}
      {choiceEffect.energy !== undefined && (
        <li>💪 精力: {choiceEffect.energy > 0 ? '+' : ''}{choiceEffect.energy}</li>
      )}
      {choiceEffect.rationality !== undefined && (
        <li>🧠 理性: {choiceEffect.rationality > 0 ? '+' : ''}{choiceEffect.rationality}</li>
      )}
    </ul>
  ));

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="feedback-modal" onClick={(e) => e.stopPropagation()}>
        <div className="feedback-header">
          {speakerSprite && (
            <CharacterSprite
              spritePath={speakerSprite}
              name={speakerName || '角色'}
              emotion={emotion}
              className="feedback-speaker-sprite"
            />
          )}
          <h3>{speakerName || '反馈'}</h3>
        </div>
        <div className="feedback-content">
          <p>{message}</p>

          {/* 概念介绍 */}
          {conceptDetails && (
            <div className="concept-section">
              <h4>涉及概念: {conceptDetails.name}</h4>
              <p><strong>定义:</strong> {conceptDetails.description}</p>
              {relatedDialogue && (
                <p><strong>学姐说:</strong> {relatedDialogue}</p>
              )}
            </div>
          )}

          {/* 选择效果 */}
          {choiceEffect && (
            <div className="effect-section">
              <h4>选择影响:</h4>
              <EffectList />
            </div>
          )}
        </div>
        <button className="feedback-close-btn" onClick={onClose}>
          继续
        </button>
      </div>
    </div>
  );
};

export default React.memo(EnhancedFeedbackModal);