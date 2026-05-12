import { useEffect, useRef, useCallback, useState } from 'react';
import { wsService } from '@/services/websocket.service';
import { useAuthStore } from '@/store/authStore';
import type { ChatMessage } from '@/types';

export function useWebSocketChat(sessionId: string | null) {
  const { accessToken } = useAuthStore();
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesRef = useRef<ChatMessage[]>([]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const handleMessage = useCallback((message: ChatMessage) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  useEffect(() => {
    if (!sessionId || !accessToken) return;

    if (!wsService.isConnected()) {
      wsService.connect(accessToken);
    }

    const checkConnection = setInterval(() => {
      if (wsService.isConnected()) {
        setIsConnected(true);
        clearInterval(checkConnection);
        wsService.subscribeToSession(sessionId, handleMessage);
      }
    }, 100);

    return () => {
      clearInterval(checkConnection);
      if (sessionId) {
        wsService.unsubscribeFromSession(sessionId, handleMessage);
      }
    };
  }, [sessionId, accessToken, handleMessage]);

  const sendMessage = useCallback(
    (content: string) => {
      if (sessionId) {
        wsService.sendMessage(sessionId, content);
      }
    },
    [sessionId],
  );

  const setMessageList = useCallback((msgs: ChatMessage[]) => {
    setMessages(msgs);
  }, []);

  return {
    messages,
    isConnected,
    sendMessage,
    setMessageList,
  };
}
