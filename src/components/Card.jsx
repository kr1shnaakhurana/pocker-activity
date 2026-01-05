import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ card, size = 'md', isHidden = false, className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-12',
    md: 'w-12 h-16',
    lg: 'w-16 h-24'
  };

  const getSuitSymbol = (suit) => {
    const symbols = {
      hearts: '♥️',
      diamonds: '♦️',
      clubs: '♣️',
      spades: '♠️'
    };
    return symbols[suit] || '?';
  };

  const getSuitColor = (suit) => {
    return suit === 'hearts' || suit === 'diamonds' ? 'text-red-500' : 'text-black';
  };

  const getRankDisplay = (rank) => {
    return rank;
  };

  if (isHidden) {
    return (
      <div className={`${sizeClasses[size]} ${className}`}>
        <div className="w-full h-full bg-gradient-to-br from-blue-800 to-blue-900 border-2 border-blue-600 rounded-lg shadow-lg relative overflow-hidden">
          {/* Card Back Pattern */}
          <div className="absolute inset-1 bg-gradient-to-br from-blue-600 to-blue-700 rounded border border-blue-500">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-blue-300 text-xs opacity-50">🃏</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className={`${sizeClasses[size]} ${className}`}>
        <div className="w-full h-full bg-gray-700/50 border-2 border-gray-600/50 rounded-lg border-dashed" />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className={`${sizeClasses[size]} ${className}`}
    >
      <div className="w-full h-full bg-white border-2 border-gray-300 rounded-lg shadow-lg relative overflow-hidden">
        {/* Card Content */}
        <div className="absolute inset-1 flex flex-col justify-between p-1">
          {/* Top Left */}
          <div className={`text-left ${getSuitColor(card.suit)} font-bold text-xs leading-none`}>
            <div>{getRankDisplay(card.rank)}</div>
            <div className="text-xs">{getSuitSymbol(card.suit)}</div>
          </div>

          {/* Center Symbol */}
          <div className={`flex-1 flex items-center justify-center ${getSuitColor(card.suit)} text-lg`}>
            {getSuitSymbol(card.suit)}
          </div>

          {/* Bottom Right (Rotated) */}
          <div className={`text-right ${getSuitColor(card.suit)} font-bold text-xs leading-none transform rotate-180`}>
            <div>{getRankDisplay(card.rank)}</div>
            <div className="text-xs">{getSuitSymbol(card.suit)}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Card;