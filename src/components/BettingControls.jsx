import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BettingControls = ({ onAction, currentBet, chips, callAmount }) => {
  const [raiseAmount, setRaiseAmount] = useState(callAmount * 2);
  const [showRaiseInput, setShowRaiseInput] = useState(false);

  const handleRaise = () => {
    if (raiseAmount > 0 && raiseAmount <= chips) {
      onAction('raise', raiseAmount);
      setShowRaiseInput(false);
    }
  };

  const canCall = callAmount > 0 && callAmount <= chips;
  const canRaise = chips > callAmount;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-discord-dark/90 backdrop-blur-sm rounded-lg p-4 border border-gray-700"
    >
      <div className="flex flex-col space-y-4">
        {/* Action Buttons */}
        <div className="flex space-x-3 justify-center">
          {/* Fold Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAction('fold')}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors shadow-lg"
          >
            🚫 Fold
          </motion.button>

          {/* Call Button */}
          {canCall && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAction('call')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg"
            >
              📞 Call {callAmount.toLocaleString()}
            </motion.button>
          )}

          {/* Check Button (when call amount is 0) */}
          {callAmount === 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAction('call')}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-lg"
            >
              ✅ Check
            </motion.button>
          )}

          {/* Raise Button */}
          {canRaise && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowRaiseInput(!showRaiseInput)}
              className="px-6 py-3 bg-poker-gold hover:bg-yellow-600 text-black font-medium rounded-lg transition-colors shadow-lg"
            >
              📈 Raise
            </motion.button>
          )}
        </div>

        {/* Raise Input */}
        {showRaiseInput && canRaise && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-600 pt-4"
          >
            <div className="flex flex-col space-y-3">
              <div className="text-center text-gray-300 text-sm">
                Raise Amount (Current: {currentBet.toLocaleString()})
              </div>
              
              {/* Quick Raise Buttons */}
              <div className="flex space-x-2 justify-center">
                {[
                  { label: 'Min', value: callAmount * 2 },
                  { label: '1/2 Pot', value: Math.floor(chips * 0.5) },
                  { label: 'All In', value: chips }
                ].map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setRaiseAmount(option.value)}
                    className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min={callAmount * 2}
                  max={chips}
                  value={raiseAmount}
                  onChange={(e) => setRaiseAmount(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-poker-gold font-medium min-w-20 text-right">
                  {raiseAmount.toLocaleString()}
                </div>
              </div>

              {/* Confirm Raise */}
              <div className="flex space-x-2">
                <button
                  onClick={handleRaise}
                  disabled={raiseAmount < callAmount * 2 || raiseAmount > chips}
                  className="flex-1 px-4 py-2 bg-poker-gold hover:bg-yellow-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-medium rounded transition-colors"
                >
                  Confirm Raise
                </button>
                <button
                  onClick={() => setShowRaiseInput(false)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Action Info */}
        <div className="text-center text-gray-400 text-sm">
          {callAmount > 0 ? (
            <span>Call {callAmount.toLocaleString()} to stay in the hand</span>
          ) : (
            <span>No bet to call - you can check or raise</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BettingControls;