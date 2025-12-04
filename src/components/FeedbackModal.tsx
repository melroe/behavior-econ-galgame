// src/components/FeedbackModal.tsx

import React, { useEffect } from 'react';
import CharacterSprite from './CharacterSprite';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  conceptName?: string;
  speakerName?: string;
  speakerSprite?: string;
  emotion?: string;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  message,
  conceptName,
  speakerName,
  speakerSprite,
  emotion = 'normal'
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

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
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
          {conceptName && (
            <div className="concept-tag">
              涉及概念: <strong>{conceptName}</strong>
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

export default FeedbackModal;