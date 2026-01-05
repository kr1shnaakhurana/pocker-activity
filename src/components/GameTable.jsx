import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from './Card';
import PlayerAvatar from './PlayerAvatar';

const GameTable = ({ communityCards, pot, round, players, currentPlayerId }) => {
  return (
    <div className="flex-1 flex items-center justify-center relative min-h-0 py-4">
      {/* Poker Table */}
      <div className="relative w-full max-w-2xl">
        {/* Table Surface */}
        <div className="w-full aspect-[3/2] max-w-lg mx-auto bg-gradient-to-br from-green-800 to-green-900 rounded-full border-8 border-yellow-600 shadow-2xl relative overflow-hidden">
          {/* Table Pattern */}
          <div className="absolute inset-4 border-2 border-yellow-500/30 rounded-full"></div>
          
          {/* Community Cards Area */}
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="flex flex-col items-center space-y-3">
              {/* Community Cards */}
              <div className="flex space-x-1.5">
                <AnimatePresence>
                  {communityCards.map((card, index) => (
                    <motion.div
                      key={card.id}
                      initial={{ 
                        x: 0, 
                        y: -100, 
                        rotate: 180,
                        opacity: 0 
                      }}
                      animate={{ 
                        x: 0, 
                        y: 0, 
                        rotate: 0,
                        opacity: 1 
                      }}
                      transition={{ 
                        delay: index * 0.2,
                        duration: 0.5,
                        ease: "easeOut"
                      }}
                    >
                      <Card card={card} size="sm" />
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {/* Placeholder cards for future rounds */}
                {Array.from({ length: 5 - communityCards.length }).map((_, index) => (
                  <div
                    key={`placeholder-${index}`}
                    className="w-8 h-12 bg-gray-700/30 border-2 border-gray-600/30 rounded border-dashed"
                  />
                ))}
              </div>

              {/* Pot */}
              <motion.div
                animate={{ scale: pot > 0 ? [1, 1.05, 1] : 1 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <div className="text-poker-gold font-bold text-base">
                  💰 {pot.toLocaleString()}
                </div>
                <div className="text-gray-300 text-xs capitalize">
                  {round} Round
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Player Positions Around Table */}
        <div className="absolute inset-0">
          {players.map((player, index) => {
            // Better positioning logic for different player counts
            let x, y;
            
            if (players.length === 1) {
              x = 0;
              y = 120; // Bottom position
            } else if (players.length === 2) {
              x = 0;
              y = index === 0 ? 120 : -120; // Bottom and top
            } else if (players.length === 3) {
              const angles = [-90, 30, 150]; // Bottom, top-right, top-left
              const angle = angles[index];
              const radius = 140;
              x = Math.cos(angle * Math.PI / 180) * radius;
              y = Math.sin(angle * Math.PI / 180) * radius;
            } else {
              // For 4+ players, distribute evenly around the table
              const angle = (index * 360) / players.length - 90; // Start from top
              const radius = 140;
              x = Math.cos(angle * Math.PI / 180) * radius;
              y = Math.sin(angle * Math.PI / 180) * radius;
            }
            
            return (
              <motion.div
                key={player.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  zIndex: player.id === currentPlayerId ? 10 : 5
                }}
              >
                <PlayerAvatar
                  player={player}
                  isCurrentTurn={player.id === currentPlayerId}
                  position={index}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GameTable;