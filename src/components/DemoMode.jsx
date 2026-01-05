import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GameTable from './GameTable';
import PlayerHand from './PlayerHand';
import BettingControls from './BettingControls';
import GameStatus from './GameStatus';

const DemoMode = () => {
  const [gameState, setGameState] = useState({
    roomId: 'demo-room',
    gameState: 'playing',
    players: [
      {
        id: 'player-1',
        name: 'You',
        avatar: null,
        chips: 1000,
        cards: [
          { suit: 'hearts', rank: 'A', id: 'A_hearts' },
          { suit: 'spades', rank: 'K', id: 'K_spades' }
        ],
        bet: 50,
        folded: false,
        isHost: true
      },
      {
        id: 'player-2',
        name: 'Alice',
        avatar: null,
        chips: 950,
        cards: [],
        bet: 50,
        folded: false,
        isHost: false
      },
      {
        id: 'player-3',
        name: 'Bob',
        avatar: null,
        chips: 800,
        cards: [],
        bet: 0,
        folded: true,
        isHost: false
      }
    ],
    currentPlayer: 'player-1',
    pot: 150,
    communityCards: [
      { suit: 'diamonds', rank: '10', id: '10_diamonds' },
      { suit: 'clubs', rank: 'J', id: 'J_clubs' },
      { suit: 'hearts', rank: 'Q', id: 'Q_hearts' }
    ],
    round: 'flop',
    hostId: 'player-1'
  });

  const [isConnected] = useState(true);
  const currentPlayer = gameState.players.find(p => p.id === 'player-1');

  const handlePlayerAction = (action, amount = 0) => {
    console.log(`Demo action: ${action}`, amount);
    
    // Simulate game progression
    setGameState(prev => {
      const newState = { ...prev };
      
      if (action === 'call') {
        newState.currentPlayer = 'player-2';
        newState.pot += 50;
      } else if (action === 'raise') {
        newState.currentPlayer = 'player-2';
        newState.pot += amount;
        const player = newState.players.find(p => p.id === 'player-1');
        if (player) {
          player.chips -= amount;
          player.bet += amount;
        }
      } else if (action === 'fold') {
        newState.currentPlayer = 'player-2';
        const player = newState.players.find(p => p.id === 'player-1');
        if (player) {
          player.folded = true;
        }
      }
      
      return newState;
    });
  };

  // Auto-progress demo every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState(prev => {
        if (prev.round === 'flop') {
          return {
            ...prev,
            round: 'turn',
            communityCards: [
              ...prev.communityCards,
              { suit: 'spades', rank: '9', id: '9_spades' }
            ]
          };
        } else if (prev.round === 'turn') {
          return {
            ...prev,
            round: 'river',
            communityCards: [
              ...prev.communityCards,
              { suit: 'diamonds', rank: 'K', id: 'K_diamonds' }
            ]
          };
        }
        return prev;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-poker-green to-green-800 overflow-hidden flex flex-col">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full flex flex-col"
      >
        {/* Demo Banner */}
        <div className="bg-yellow-600 text-black text-center py-2 font-medium text-sm">
          🎮 DEMO MODE - This is how the game looks in Discord!
        </div>

        {/* Game Status Bar */}
        <GameStatus 
          gameState={gameState}
          isConnected={isConnected}
          currentPlayer={currentPlayer}
        />

        {/* Main Game Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Community Cards & Pot Area */}
          <div className="flex-1 min-h-0">
            <GameTable 
              communityCards={gameState.communityCards}
              pot={gameState.pot}
              round={gameState.round}
              players={gameState.players}
              currentPlayerId={gameState.currentPlayer}
            />
          </div>

          {/* Bottom UI Area */}
          <div className="flex-shrink-0 p-4 space-y-4">
            {/* Player's Hand */}
            <div className="flex justify-center">
              <PlayerHand 
                cards={currentPlayer.cards}
                chips={currentPlayer.chips}
                bet={currentPlayer.bet}
                isCurrentTurn={gameState.currentPlayer === 'player-1'}
              />
            </div>

            {/* Betting Controls */}
            {gameState.currentPlayer === 'player-1' && !currentPlayer.folded && (
              <div className="flex justify-center">
                <BettingControls
                  onAction={handlePlayerAction}
                  currentBet={currentPlayer.bet}
                  chips={currentPlayer.chips}
                  callAmount={50}
                />
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DemoMode;