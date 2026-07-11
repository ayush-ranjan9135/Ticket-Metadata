import { useEffect } from 'react';
import { useChatStore } from '@/store/chatStore';

export function useSocket() {
  const { setConnected, setReconnecting, addMessage, setTyping } = useChatStore();

  useEffect(() => {
    // Simulate initial connection delay
    const connectTimer = setTimeout(() => {
      setConnected(true);
    }, 1500);

    // Simulate receiving a message randomly
    const messageInterval = setInterval(() => {
      const isTyping = Math.random() > 0.7;
      if (isTyping) {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          addMessage({
            id: Date.now().toString(),
            text: "Yes, it happens randomly even when the laptop is stationary.",
            sender: 'customer',
            timestamp: new Date().toISOString(),
          });
        }, 2000);
      }
    }, 15000);

    // Simulate random disconnection for "Bad Network Handling" demo
    const disconnectInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setConnected(false);
        setReconnecting(true);
        
        setTimeout(() => {
          setReconnecting(false);
          setConnected(true);
        }, 3000);
      }
    }, 25000);

    return () => {
      clearTimeout(connectTimer);
      clearInterval(messageInterval);
      clearInterval(disconnectInterval);
    };
  }, [setConnected, setReconnecting, addMessage, setTyping]);
}
