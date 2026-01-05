import { useState, useEffect } from 'react';

// Fallback for Discord SDK when not available
let DiscordSDK;
try {
  DiscordSDK = require('@discord/embedded-app-sdk').DiscordSDK;
} catch (e) {
  console.log('Discord SDK not available, using fallback');
  DiscordSDK = null;
}

export const useDiscord = () => {
  const [discordSdk, setDiscordSdk] = useState(null);
  const [user, setUser] = useState(null);
  const [channelId, setChannelId] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeDiscord = async () => {
      try {
        // Check if we're in development mode or Discord environment
        const isInDiscord = window.location.hostname !== 'localhost' && window.DiscordSDK;
        
        if (isInDiscord && DiscordSDK && import.meta.env.VITE_DISCORD_CLIENT_ID !== 'your_discord_application_id_here') {
          // Initialize Discord SDK
          const sdk = new DiscordSDK(import.meta.env.VITE_DISCORD_CLIENT_ID);
          
          // Wait for SDK to be ready
          await sdk.ready();
          
          // Authenticate user
          const { code } = await sdk.commands.authorize({
            client_id: import.meta.env.VITE_DISCORD_CLIENT_ID,
            response_type: 'code',
            state: '',
            prompt: 'none',
            scope: ['identify', 'guilds']
          });

          // Exchange code for access token
          const response = await fetch('/api/token', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code }),
          });

          const { access_token } = await response.json();

          // Authenticate with Discord
          const auth = await sdk.commands.authenticate({ access_token });
          
          if (auth?.user) {
            setUser(auth.user);
          }

          // Get channel info
          const channel = sdk.channelId;
          const guild = sdk.guildId;
          
          setChannelId(channel);
          setDiscordSdk(sdk);
          setIsReady(true);

          console.log('✅ Discord SDK initialized successfully');
          console.log('User:', auth?.user);
          console.log('Channel:', channel);
          console.log('Guild:', guild);
        } else {
          // Development fallback
          console.log('🔧 Using development mode - simulating Discord user');
          setUser({
            id: 'dev-user-' + Math.random().toString(36).substr(2, 9),
            username: 'DevPlayer',
            avatar: null
          });
          setChannelId('dev-channel-123');
          setIsReady(true);
        }

      } catch (err) {
        console.error('❌ Failed to initialize Discord SDK:', err);
        
        // Always fallback to development mode if there's an error
        console.log('🔧 Falling back to development mode');
        setUser({
          id: 'dev-user-' + Math.random().toString(36).substr(2, 9),
          username: 'DevPlayer',
          avatar: null
        });
        setChannelId('dev-channel-123');
        setIsReady(true);
      }
    };

    initializeDiscord();
  }, []);

  return {
    discordSdk,
    user,
    channelId,
    isReady,
    error
  };
};