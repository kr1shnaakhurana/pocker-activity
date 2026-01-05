import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

const PlayerHand = ({ cards, chips, bet, isCurrentTurn }) => {
  return (
    <motion.div
      animate={{
        y: isCurrentTurn ? -5 : 0,
        boxShadow: isCurrentTurn 
          ? '0 8px 25px rgba(255, 215, 0, 0.3)' 
          : '0 4px 15px rgba(0, 0, 0, 0.2)'
      }}
      className="bg-discord-dark/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700 max-w-md"
    >
      <div className="flex items-center justify-between space-x-4">
        {/* Player Cards */}
        <div className="flex space-x-2">
          {cards && cards.length > 0 ? (
            cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0, rotate: 5 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card card={card} size="md" />
              </motion.div>
            ))
          ) : (
            // Placeholder cards
            Array.from({ length: 2 }).map((_, index) => (
              <Card key={index} card={null} size="md" isHidden />
            ))
          )}
        </div>

        {/* Player Stats */}
        <div className="flex flex-col items-end space-y-1 text-right min-w-0">
          {/* Chips */}
          <div className="flex items-center space-x-1">
            <span className="text-poker-gold text-lg font-bold">
              💰 {chips.toLocaleString()}
            </span>
          </div>
          
          {/* Current Bet */}
          {bet > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center space-x-1"
            >
              <span className="text-yellow-400 text-sm font-medium">
                🎯 Bet: {bet.toLocaleString()}
              </span>
            </motion.div>
          )}

          {/* Turn Indicator */}
          {isCurrentTurn && (
            <motion.div
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-poker-gold font-medium text-xs"
            >
              🎯 Your Turn
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PlayerHand;