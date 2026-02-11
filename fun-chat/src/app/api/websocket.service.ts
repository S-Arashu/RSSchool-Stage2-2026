import { type WSMessage, WSMessageType } from '../models/types';
import { WS_SERVER_URL } from '../utils/constants';

type MessageHandler<T = unknown> = (payload: T) => void;

export class WebSocketService {
  private ws: WebSocket | null = null;
  private messageHandlers: Map<WSMessageType, MessageHandler> = new Map();
  private reconnectAttempts = 0;
  private readonly maxReconnectAttempts = 5;
  private readonly reconnectDelay = 3000;
  private isIntentionalDisconnect = false;

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(WS_SERVER_URL);

      this.ws.onopen = (): void => {
        this.reconnectAttempts = 0;
        this.isIntentionalDisconnect = false;
        resolve();
      };

      this.ws.onerror = (error): void => {
        reject(error);
      };

      this.ws.onmessage = (event): void => {
        this.handleMessage(event.data);
      };

      this.ws.onclose = (): void => {
        if (!this.isIntentionalDisconnect) {
          this.attemptReconnect();
        }
      };
    });
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;

      setTimeout(() => {
        this.connect().catch(() => {
          console.error('Reconnection failed');
        });
      }, this.reconnectDelay);
    }
  }

  send<T>(message: WSMessage<T>): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.error('Websocket is not connected');
    }
  }

  on<T>(type: WSMessageType, handler: MessageHandler<T>): void {
    this.messageHandlers.set(type, handler as MessageHandler);
  }

  off(type: WSMessageType): void {
    this.messageHandlers.delete(type);
  }

  private handleMessage(data: string): void {
    try {
      const message: WSMessage = JSON.parse(data);
      console.log('WS message received:', message.type, message.payload);
      const handler = this.messageHandlers.get(message.type);

      if (handler && message.payload !== null) {
        handler(message.payload);
      } else {
        console.warn('No handler for type:', message.type, 'or payload is null');
      }
    } catch (error) {
      console.error('Failed to parse WebSocket message:', error);
    }
  }

  disconnect(): void {
    this.isIntentionalDisconnect = true;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}
