import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameTable from './components/GameTable';
import PlayerHand from './components/PlayerHand';
import BettingControls from './components/BettingControls';
import GameStatus from './components/GameStatus';
import LoadingScreen from './components/LoadingScreen';
import DemoMode from './components/DemoMode';
import { useWebSocket } from './socket/useWebSocket';
import { useDiscord } from './discord/useDiscord';

function App() {
  const [gameState, setGameState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDemo, setShowDemo] = useState(false);
  
  const { discordSdk, user, channelId } = useDiscord();
  const { 
    socket, 
    isConnected, 
    joinRoom, 
    sendPlayerAction, 
    gameData 
  } = useWebSocket();

  // Check if we should show demo mode
  useEffect(() => {
    const isLocalhost = window.location.hostname === 'localhost';
    const hasDiscordConfig = import.meta.env.VITE_DISCORD_CLIENT_ID !== 'your_discord_application_id_here';
    const isInDiscord = window.parent !== window; // Check if in iframe (Discord)
    
    // Show demo mode only if on localhost AND no Discord config AND not in Discord iframe
    if (isLocalhost && !hasDiscordConfig && !isInDiscord) {
      setShowDemo(true);
      setIsLoading(false);
    }
  }, []);

  // Initialize Discord SDK and connect to game
  useEffect(() => {
    if (showDemo) return; // Skip if in demo mode
    
    const initializeGame = async () => {
      try {
        if (user && channelId) {
          // Join the game room using voice channel ID
          await joinRoom(channelId, {
            id: user.id,
            name: user.username,
            avatar: user.avatar
          });
          
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Failed to initialize game:', err);
        setError('Failed to connect to game server');
        setIsLoading(false);
      }
    };

    initializeGame();
  }, [user, channelId, joinRoom, showDemo]);

  // Update game state when receiving data from WebSocket
  useEffect(() => {
    if (gameData) {
      setGameState(gameData);
    }
  }, [gameData]);

  const handlePlayerAction = (action, amount = 0) => {
    if (gameState && user && gameState.currentPlayer === user.id) {
      sendPlayerAction(action, amount);
    }
  };

  // Show demo mode for localhost without Discord config
  if (showDemo) {
    return <DemoMode />;
  }

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-poker-green to-green-800">
        <div className="text-center p-8 bg-red-900/20 rounded-lg border border-red-500/30">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Connection Error</h2>
          <p className="text-red-300">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!gameState) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-poker-green to-green-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-poker-gold mx-auto mb-4"></div>
          <p className="text-white">Connecting to game...</p>
        </div>
      </div>
    );
  }

  const currentPlayer = gameState.players.find(p => p.id === user?.id);
  const isCurrentTurn = gameState.currentPlayer === user?.id;

  return (
    <div className="h-screen bg-gradient-to-br from-poker-green to-green-800 overflow-hidden">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-full flex flex-col"
        >
          {/* Game Status Bar */}
          <GameStatus 
            gameState={gameState}
            isConnected={isConnected}
            currentPlayer={currentPlayer}
          />

          {/* Main Game Area */}
          <div className="flex-1 flex flex-col justify-between p-4">
            {/* Community Cards & Pot */}
            <GameTable 
              communityCards={gameState.communityCards}
              pot={gameState.pot}
              round={gameState.round}
              players={gameState.players}
              currentPlayerId={gameState.currentPlayer}
            />

            {/* Player's Hand & Controls */}
            <div className="flex flex-col items-center space-y-4">
              {currentPlayer && (
                <PlayerHand 
                  cards={currentPlayer.cards}
                  chips={currentPlayer.chips}
                  bet={currentPlayer.bet}
                  isCurrentTurn={isCurrentTurn}
                />
              )}

              {gameState.gameState === 'playing' && isCurrentTurn && (
                <BettingControls
                  onAction={handlePlayerAction}
                  currentBet={currentPlayer?.bet || 0}
                  chips={currentPlayer?.chips || 0}
                  callAmount={gameState.callAmount || 0}
                />
              )}
            </div>
          </div>

          {/* Waiting for Players */}
          {gameState.gameState === 'waiting' && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/50"
            >
              <div className="text-center p-8 bg-discord-dark rounded-lg border border-poker-gold/30">
                <h2 className="text-2xl font-bold text-poker-gold mb-4">
                  🃏 Midnight Poker
                </h2>
                <p className="text-white mb-4">
                  Waiting for players... ({gameState.players.length}/8)
                </p>
                <div className="text-sm text-gray-300">
                  Game starts automatically with 2+ players
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;