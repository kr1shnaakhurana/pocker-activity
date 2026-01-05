import React from 'react';
import { motion } from 'framer-motion';

const PlayerAvatar = ({ player, isCurrentTurn, position }) => {
  const getAvatarUrl = (avatar, userId) => {
    if (avatar) {
      return `https://cdn.discordapp.com/avatars/${userId}/${avatar}.png`;
    }
    return `https://cdn.discordapp.com/embed/avatars/${userId % 5}.png`;
  };

  return (
    <motion.div
      animate={{
        scale: isCurrentTurn ? 1.1 : 1,
        boxShadow: isCurrentTurn 
          ? '0 0 20px rgba(255, 215, 0, 0.8)' 
          : '0 4px 8px rgba(0, 0, 0, 0.3)'
      }}
      className="flex flex-col items-center space-y-2"
    >
      {/* Player Avatar */}
      <div className={`relative ${isCurrentTurn ? 'ring-4 ring-poker-gold' : ''} rounded-full`}>
        <img
          src={getAvatarUrl(player.avatar, player.id)}
          alt={player.name}
          className="w-12 h-12 rounded-full border-2 border-gray-300"
        />
        
        {/* Host Crown */}
        {player.isHost && (
          <div className="absolute -top-2 -right-1 text-poker-gold text-lg">
            👑
          </div>
        )}

        {/* Folded Overlay */}
        {player.folded && (
          <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
            <span className="text-red-400 text-xs font-bold">FOLD</span>
          </div>
        )}

        {/* Turn Timer */}
        {isCurrentTurn && (
          <motion.div
            initial={{ pathLength: 1 }}
            animate={{ pathLength: 0 }}
            transition={{ duration: 30, ease: "linear" }}
            className="absolute inset-0"
          >
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="28"
                fill="none"
                stroke="rgba(255, 215, 0, 0.8)"
                strokeWidth="2"
                strokeDasharray="176"
                strokeLinecap="round"
                style={{ pathLength: 1 }}
              />
            </svg>
          </motion.div>
        )}
      </div>

      {/* Player Info */}
      <div className="text-center min-w-0">
        <div className="text-white text-sm font-medium truncate max-w-20">
          {player.name}
        </div>
        <div className="text-poker-gold text-xs font-bold">
          💰 {player.chips.toLocaleString()}
        </div>
        {player.bet > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-yellow-400 text-xs"
          >
            Bet: {player.bet.toLocaleString()}
          </motion.div>
        )}
      </div>

      {/* Player Cards (if visible) */}
      {player.cards && player.cards.length > 0 && (
        <div className="flex space-x-1">
          {player.cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="w-6 h-8 bg-white border border-gray-300 rounded shadow-sm"
            >
              {/* Simplified card display */}
              <div className="w-full h-full flex items-center justify-center text-xs">
                🃏
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default PlayerAvatar;