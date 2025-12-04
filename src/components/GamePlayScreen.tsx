// src/components/GamePlayScreen.tsx

import React, { useState, useCallback } from 'react';
import { useGame } from '../contexts/GameContext';
import { characters } from '../data/characters';
import EnhancedFeedbackModal from './EnhancedFeedbackModal';
import CharacterSprite from './CharacterSprite';
import BackgroundImage from './BackgroundImage';

const GamePlayScreen: React.FC = () => {
  const { state, dispatch } = useGame();
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    message: '',
    conceptName: '',
    speakerName: '',
    speakerSprite: '',
    choiceEffect: null
  });
  const [lastChoice, setLastChoice] = useState<any>(null); // 存储最后的选择

  // 从当前run的事件列表中获取当前事件
  const currentEvent = state.runEvents[state.currentEventIndex] || state.runEvents[0];

  const handleChoice = useCallback((choice: any) => {
    // 显示反馈弹窗
    const currentSpeaker = characters.find(c => c.id === currentEvent.speakerId) || characters[0];
    const emotionSprite = currentSpeaker.sprites[currentEvent.speakerEmotion as keyof typeof currentSpeaker.sprites]
      || currentSpeaker.sprites.normal;

    setFeedbackData({
      message: choice.immediateFeedback,
      conceptName: currentEvent.conceptTag,
      speakerName: currentSpeaker.name,
      speakerSprite: emotionSprite,
      choiceEffect: choice.effects
    });

    setLastChoice(choice); // 存储选择
    setShowFeedback(true);
  }, [currentEvent]);

  const handleFeedbackClose = useCallback(() => {
    setShowFeedback(false);

    // 在关闭反馈后，执行选择效果并移动到下一个事件
    if (lastChoice) {
      dispatch({
        type: 'MAKE_CHOICE',
        choiceId: lastChoice.id,
        effects: lastChoice.effects
      });
      setLastChoice(null); // 重置选择
    }
  }, [dispatch, lastChoice]);

  // 获取当前说话角色
  const currentSpeaker = characters.find(c => c.id === currentEvent.speakerId) || characters[0];
  const emotionSprite = currentSpeaker.sprites[currentEvent.speakerEmotion as keyof typeof currentSpeaker.sprites]
    || currentSpeaker.sprites.normal;

  // 使用React.memo优化内部组件
  const ChoiceButtons = React.memo(() => (
    <>
      {currentEvent.choices.map((choice) => (
        <button
          key={choice.id}
          className="choice-btn"
          onClick={() => handleChoice(choice)}
        >
          {choice.text}
        </button>
      ))}
    </>
  ));

  return (
    <div className="game-screen">
      <BackgroundImage backgroundId={currentEvent.backgroundId} />

      {/* 角色立绘区域 */}
      <div className="character-area">
        <CharacterSprite
          spritePath={emotionSprite}
          name={currentSpeaker.name}
          emotion={currentEvent.speakerEmotion || 'normal'}
          className="character-sprite"
        />
      </div>

      {/* 对话框区域 */}
      <div className="dialogue-area">
        <div className="speaker">{currentSpeaker.name}</div>
        <div className="dialogue-text">
          {currentEvent.description}
        </div>

        {/* 选项按钮 */}
        <div className="choices">
          <ChoiceButtons />
        </div>
      </div>

      {/* 反馈弹窗 */}
      <EnhancedFeedbackModal
        isOpen={showFeedback}
        onClose={handleFeedbackClose}
        message={feedbackData.message}
        conceptName={feedbackData.conceptName}
        speakerName={feedbackData.speakerName}
        speakerSprite={feedbackData.speakerSprite}
        emotion={currentEvent.speakerEmotion || 'normal'}
        choiceEffect={feedbackData.choiceEffect}
      />
    </div>
  );
};

export default React.memo(GamePlayScreen);