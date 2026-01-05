import React from 'react';
import { motion } from 'framer-motion';

const GameStatus = ({ gameState, isConnected, currentPlayer }) => {
  const getStatusColor = () => {
    if (!isConnected) return 'bg-red-500';
    if (gameState.gameState === 'waiting') return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusText = () => {
    if (!isConnected) return 'Disconnected';
    if (gameState.gameState === 'waiting') return 'Waiting for players';
    return `Round: ${gameState.round}`;
  };

  return (
    <div className="bg-discord-dark border-b border-gray-700 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Connection Status */}
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
          <span className="text-white font-medium">{getStatusText()}</span>
        </div>

        {/* Player Count */}
        <div className="flex items-center space-x-4">
          <div className="text-gray-300 text-sm">
            Players: {gameState.players.length}/8
          </div>
          
          {currentPlayer && (
            <div className="flex items-center space-x-2">
              <div className="text-poker-gold font-medium">
                💰 {currentPlayer.chips.toLocaleString()}
              </div>
              {currentPlayer.isHost && (
                <div className="bg-discord-primary px-2 py-1 rounded text-xs text-white">
                  HOST
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Current Turn Indicator */}
      {gameState.gameState === 'playing' && gameState.currentPlayer && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-center"
        >
          <div className="text-sm text-gray-300">
            {gameState.currentPlayer === currentPlayer?.id ? (
              <span className="text-poker-gold font-medium">🎯 Your turn!</span>
            ) : (
              <span>
                Waiting for{' '}
                <span className="text-white font-medium">
                  {gameState.players.find(p => p.id === gameState.currentPlayer)?.name}
                </span>
              </span>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GameStatus;