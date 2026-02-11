import type { User, Message, UserStatus, UserOnlineStatus } from '../models/types';

interface AppState {
  currentUser: User | null;
  users: Map<string, UserOnlineStatus>;
  messages: Map<string, Message[]>;
  selectedUser: string | null;
  unreadCounts: Map<string, number>;
  isConnected: boolean;
}

type StateListener = (state: AppState) => void;

export class StateManager {
  private state: AppState = {
    currentUser: null,
    users: new Map(),
    messages: new Map(),
    selectedUser: null,
    unreadCounts: new Map(),
    isConnected: false,
  };

  private listeners: Set<StateListener> = new Set();

  subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((listener) => {
      listener(this.state);
    });
  }

  setCurrentUser(user: User | null): void {
    this.state.currentUser = user;
    this.notify();
  }

  getCurrentUser(): User | null {
    return this.state.currentUser;
  }

  updateUserStatus(userStatus: UserStatus): void {
    const onlineStatus: UserOnlineStatus = {
      login: userStatus.login,
      isOnline: userStatus.isLogined,
    };
    this.state.users.set(userStatus.login, onlineStatus);
    this.notify();
  }

  getUsers(): UserOnlineStatus[] {
    return Array.from(this.state.users.values()).filter(
      (user) => user.login !== this.state.currentUser?.login
    );
  }

  addMessage(message: Message): void {
    const chatPartner = message.from === this.state.currentUser?.login ? message.to : message.from;

    const messages = this.state.messages.get(chatPartner) || [];
    messages.push(message);
    this.state.messages.set(chatPartner, messages);

    if (message.from !== this.state.currentUser?.login && chatPartner !== this.state.selectedUser) {
      const currentCount = this.state.unreadCounts.get(chatPartner) || 0;
      this.state.unreadCounts.set(chatPartner, currentCount + 1);
    }

    this.notify();
  }

  getMessages(userLogin: string): Message[] {
    return this.state.messages.get(userLogin) || [];
  }

  updateMessage(updatedMessage: Message): void {
    const chatPartner =
      updatedMessage.from === this.state.currentUser?.login
        ? updatedMessage.to
        : updatedMessage.from;

    const messages = this.state.messages.get(chatPartner) || [];
    const index = messages.findIndex((msg) => msg.id === updatedMessage.id);

    if (index !== -1) {
      messages[index] = updatedMessage;
      this.state.messages.set(chatPartner, messages);
      this.notify();
    }
  }

  deleteMessage(messageId: string): void {
    this.state.messages.forEach((messages, userLogin) => {
      const filteredMessages = messages.filter((msg) => msg.id !== messageId);
      if (filteredMessages.length !== messages.length) {
        this.state.messages.set(userLogin, filteredMessages);
      }
    });
    this.notify();
  }
  setSelectedUser(userLogin: string | null): void {
    this.state.selectedUser = userLogin;

    if (userLogin) {
      this.state.unreadCounts.set(userLogin, 0);
    }

    this.notify();
  }

  getSelectedUser(): string | null {
    return this.state.selectedUser;
  }

  getUnreadCount(userLogin: string): number {
    return this.state.unreadCounts.get(userLogin) || 0;
  }

  setConnectionStatus(isConnected: boolean): void {
    this.state.isConnected = isConnected;
    this.notify();
  }

  getConnectionStatus(): boolean {
    return this.state.isConnected;
  }

  clearState(): void {
    this.state = {
      currentUser: null,
      users: new Map(),
      messages: new Map(),
      selectedUser: null,
      unreadCounts: new Map(),
      isConnected: false,
    };
    this.notify();
  }
}
