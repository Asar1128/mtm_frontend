import { Client, IMessage, StompSubscription } from '@stomp/stompjs';
import type { ChatMessage } from '@/types';

class WebSocketService {
  private client: Client | null = null;
  private subscriptions: Map<string, StompSubscription> = new Map();
  private messageHandlers: Map<string, ((message: ChatMessage) => void)[]> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect(token: string): void {
    if (this.client?.active) return;

    const wsUrl = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8080/ws/chat';

    this.client = new Client({
      brokerURL: wsUrl,
      connectHeaders: {
        Authorization: `Bearer ${token}`,
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
      },
      onDisconnect: () => {
        console.log('WebSocket disconnected');
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame.headers['message']);
      },
      onWebSocketError: () => {
        this.reconnectAttempts++;
        if (this.reconnectAttempts >= this.maxReconnectAttempts) {
          this.client?.deactivate();
        }
      },
    });

    this.client.activate();
  }

  disconnect(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions.clear();
    this.client?.deactivate();
    this.client = null;
  }

  subscribeToSession(sessionId: string, onMessage: (message: ChatMessage) => void): void {
    if (!this.client?.active) return;

    const topic = `/topic/chat/${sessionId}`;

    // Store handler
    const handlers = this.messageHandlers.get(sessionId) || [];
    handlers.push(onMessage);
    this.messageHandlers.set(sessionId, handlers);

    // Subscribe only once per session
    if (!this.subscriptions.has(sessionId)) {
      const subscription = this.client.subscribe(topic, (message: IMessage) => {
        try {
          const chatMessage: ChatMessage = JSON.parse(message.body);
          const sessionHandlers = this.messageHandlers.get(sessionId) || [];
          sessionHandlers.forEach((handler) => handler(chatMessage));
        } catch (error) {
          console.error('Error parsing message:', error);
        }
      });
      this.subscriptions.set(sessionId, subscription);
    }
  }

  unsubscribeFromSession(sessionId: string, onMessage: (message: ChatMessage) => void): void {
    const handlers = this.messageHandlers.get(sessionId) || [];
    const filtered = handlers.filter((h) => h !== onMessage);
    this.messageHandlers.set(sessionId, filtered);

    if (filtered.length === 0) {
      this.subscriptions.get(sessionId)?.unsubscribe();
      this.subscriptions.delete(sessionId);
    }
  }

  sendMessage(sessionId: string, content: string): void {
    if (!this.client?.active) {
      console.error('WebSocket not connected');
      return;
    }

    this.client.publish({
      destination: `/app/chat/${sessionId}/send`,
      body: JSON.stringify({ content }),
    });
  }

  isConnected(): boolean {
    return this.client?.active ?? false;
  }
}

export const wsService = new WebSocketService();
