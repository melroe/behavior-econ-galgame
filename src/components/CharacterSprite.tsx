// src/components/CharacterSprite.tsx

import React from 'react';

interface CharacterSpriteProps {
  spritePath: string;
  name: string;
  emotion?: string;
  className?: string;
}

const CharacterSprite: React.FC<CharacterSpriteProps> = ({ 
  spritePath, 
  name, 
  emotion = 'normal', 
  className = '' 
}) => {
  // 如果图片路径不存在或使用占位图片，使用SVG
  const [imgSrc, setImgSrc] = React.useState(spritePath);

  const handleError = () => {
    // 使用更详细的SVG占位图片，展示角色和情绪
    const svgPlaceholder = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300" viewBox="0 0 200 300">
      <rect width="200" height="300" fill="%23ffffff" stroke="%23cccccc" stroke-width="2"/>
      <circle cx="100" cy="80" r="40" fill="%23ffd700"/>
      <rect x="60" y="130" width="80" height="130" fill="%234a6fa5"/>
      <text x="100" y="200" font-family="Arial" font-size="14" fill="%23333333" text-anchor="middle">${name}</text>
      <text x="100" y="220" font-family="Arial" font-size="12" fill="%23666666" text-anchor="middle">${emotion}</text>
    </svg>`;
    setImgSrc(svgPlaceholder);
  };

  return (
    <div className={`character-sprite-container ${className}`}>
      <img 
        src={imgSrc} 
        alt={`${name} ${emotion}立绘`} 
        className="character-sprite"
        onError={handleError}
      />
    </div>
  );
};

export default CharacterSprite;