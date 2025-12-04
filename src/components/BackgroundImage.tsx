// src/components/BackgroundImage.tsx

import React from 'react';
import { sceneImages } from '../data/sceneImages';

interface BackgroundImageProps {
  backgroundId?: string;
  className?: string;
}

const BackgroundImage: React.FC<BackgroundImageProps> = ({
  backgroundId = 'default',
  className = ''
}) => {
  // 如果背景ID存在于预定义的场景中，使用图片，否则使用渐变
  const backgroundImage = sceneImages[backgroundId] || sceneImages['default'];

  return (
    <div
      className={`background ${className}`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 可以添加背景装饰元素 */}
      <div className="bg-overlay"></div>
    </div>
  );
};

export default BackgroundImage;