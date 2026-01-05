import { useState, useEffect, useCallback, useRef } from 'react';

// Auto-detect WebSocket URL based on environment
const getWebSocketURL = () => {
  // If running in Discord (not localhost), use the configured URL
  if (window.location.hostname !== 'localhost') {
    return import.meta.env.VITE_WEBSOCKET_URL?.replace('http://', 'ws://').replace('https://', 'wss://');
  }
  
  // For localhost development
  return import.meta.env.VITE_WEBSOCKET_URL || 'ws://localhost:8080';
};

const WEBSOCKET_URL = getWebSocketURL();

export const useWebSocket = () => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [gameData, setGameData] = useState(null);
  const [error, setError] = useState(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 5;

  const connect = useCallback(() => {
    try {
      console.log('🔌 Connecting to WebSocket server:', WEBSOCKET_URL);
      const ws = new WebSocket(WEBSOCKET_URL);

      ws.onopen = () => {
        console.log('✅ WebSocket connected');
        setIsConnected(true);
        setError(null);
        reconnectAttemptsRef.current = 0;
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          handleMessage(message);
        } catch (err) {
          console.error('❌ Failed to parse WebSocket message:', err);
        }
      };

      ws.onclose = (event) => {
        console.log('🔌 WebSocket disconnected:', event.code, event.reason);
        setIsConnected(false);
        setSocket(null);

        // Attempt to reconnect if not a normal closure
        if (event.code !== 1000 && reconnectAttemptsRef.current < maxReconnectAttempts) {
          const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 10000);
          console.log(`🔄 Reconnecting in ${delay}ms (attempt ${reconnectAttemptsRef.current + 1}/${maxReconnectAttempts})`);
          
          reconnectTimeoutRef.current = setTimeout(() => {
            reconnectAttemptsRef.current++;
            connect();
          }, delay);
        } else if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
          setError('Failed to reconnect to game server');
        }
      };

      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
        setError('Connection error');
      };

      setSocket(ws);
    } catch (err) {
      console.error('❌ Failed to create WebSocket connection:', err);
      setError('Failed to connect to game server');
    }
  }, []);

  const handleMessage = (message) => {
    const { type, payload } = message;

    switch (type) {
      case 'GAME_STATE_UPDATE':
        setGameData(payload);
        console.log('🎮 Game state updated:', payload);
        break;
      
      case 'PLAYER_JOINED':
        console.log('👋 Player joined:', payload);
        break;
      
      case 'PLAYER_LEFT':
        console.log('👋 Player left:', payload);
        break;
      
      case 'ERROR':
        console.error('🚫 Server error:', payload);
        setError(payload.message);
        break;
      
      default:
        console.log('❓ Unknown message type:', type, payload);
    }
  };

  const sendMessage = useCallback((message) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
      return true;
    } else {
      console.warn('⚠️ WebSocket not connected, cannot send message');
      return false;
    }
  }, [socket]);

  const joinRoom = useCallback((roomId, player) => {
    return sendMessage({
      type: 'JOIN_ROOM',
      payload: { roomId, player }
    });
  }, [sendMessage]);

  const sendPlayerAction = useCallback((action, amount = 0) => {
    return sendMessage({
      type: 'PLAYER_ACTION',
      payload: { action, amount }
    });
  }, [sendMessage]);

  const leaveRoom = useCallback(() => {
    return sendMessage({
      type: 'LEAVE_ROOM',
      payload: {}
    });
  }, [sendMessage]);

  // Initialize connection
  useEffect(() => {
    connect();

    // Cleanup on unmount
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (socket) {
        socket.close(1000, 'Component unmounting');
      }
    };
  }, [connect]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []);

  return {
    socket,
    isConnected,
    gameData,
    error,
    joinRoom,
    sendPlayerAction,
    leaveRoom,
    sendMessage
  };
};