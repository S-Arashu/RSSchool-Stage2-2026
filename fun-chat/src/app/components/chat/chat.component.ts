import { type Message, type User, WSMessageType, type WSMessage } from '../../models/types';
import { StateManager } from '../../state/state.manager';
import { WebSocketService } from '../../api/websocket.service';
import { DOMHelper } from '../../utils/helpers';
import { MessageComponent } from '../message/message.component';
import { UI_MESSAGES } from '../../utils/constants';
import './chat.styles.css';

export class ChatComponent {
  private container: HTMLElement;
  private stateManager: StateManager;
  private wsService: WebSocketService;
  private currentUser: User;

  private chatHeader!: HTMLElement;
  private messagesContainer!: HTMLElement;
  private messageInput!: HTMLInputElement;
  private sendButton!: HTMLButtonElement;
  private newMessagesDivider: HTMLElement | null = null;
  private shouldRemoveDivider = false;

  constructor(
    container: HTMLElement,
    stateManager: StateManager,
    wsService: WebSocketService,
    currentUser: User
  ) {
    this.container = container;
    this.stateManager = stateManager;
    this.wsService = wsService;
    this.currentUser = currentUser;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const chatArea = DOMHelper.createElement('div', 'chat-area');

    this.chatHeader = this.createChatHeader();
    this.messagesContainer = this.createMessagesContainer();
    const inputArea = this.createInputArea();

    chatArea.append(this.chatHeader, this.messagesContainer, inputArea);
    this.container.appendChild(chatArea);

    this.setupEventListeners();
    this.updateChatView();
  }

  private createChatHeader(): HTMLElement {
    const header = DOMHelper.createElement('div', 'chat-header-bar');
    return header;
  }

  private createMessagesContainer(): HTMLElement {
    const container = DOMHelper.createElement('div', 'messages-container');
    return container;
  }

  private createInputArea(): HTMLElement {
    const inputArea = DOMHelper.createElement('div', 'input-area');

    this.messageInput = DOMHelper.createElement('input', 'message-input');
    this.messageInput.type = 'text';
    this.messageInput.placeholder = 'Type a message...';

    this.sendButton = DOMHelper.createElement('button', 'send-button', 'Send');

    inputArea.append(this.messageInput, this.sendButton);
    return inputArea;
  }

  private setupEventListeners(): void {
    this.sendButton.addEventListener('click', () => {
      this.handleSendMessage();
    });

    this.messageInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.handleSendMessage();
      }
    });

    this.messagesContainer.addEventListener('scroll', () => {
      this.handleScroll();
    });

    this.messagesContainer.addEventListener('click', () => {
      this.handleMessagesAreaClick();
    });
  }

  private handleSendMessage(): void {
    const text = this.messageInput.value.trim();
    const selectedUser = this.stateManager.getSelectedUser();

    if (text.length === 0 || !selectedUser) {
      return;
    }

    const message: WSMessage<{ to: string; text: string }> = {
      id: null,
      type: WSMessageType.MSG_SEND,
      payload: {
        to: selectedUser,
        text: text,
      },
    };

    this.wsService.send(message);
    this.messageInput.value = '';
    this.shouldRemoveDivider = true;
  }

  private handleScroll(): void {
    if (this.newMessagesDivider) {
      this.removeDivider();
    }
  }

  private handleMessagesAreaClick(): void {
    if (this.newMessagesDivider) {
      this.removeDivider();
    }
  }

  updateChatView(): void {
    const selectedUser = this.stateManager.getSelectedUser();

    if (!selectedUser) {
      this.showNoUserSelected();
      return;
    }

    this.updateChatHeader(selectedUser);
    this.renderMessages(selectedUser);
    this.enableInput();
  }

  private showNoUserSelected(): void {
    DOMHelper.clearChildren(this.chatHeader);
    DOMHelper.clearChildren(this.messagesContainer);

    const emptyMessage = DOMHelper.createElement(
      'div',
      'empty-chat-message',
      UI_MESSAGES.NO_CHAT_SELECTED
    );

    this.messagesContainer.appendChild(emptyMessage);
    this.disableInput();
  }

  private updateChatHeader(userLogin: string): void {
    DOMHelper.clearChildren(this.chatHeader);

    const userInfo = DOMHelper.createElement('div', 'chat-user-info');

    const avatar = DOMHelper.createElement('div', 'chat-user-avatar');
    avatar.textContent = userLogin.charAt(0).toUpperCase();

    const details = DOMHelper.createElement('div', 'chat-user-details');
    const name = DOMHelper.createElement('div', 'chat-user-name', userLogin);
    const status = DOMHelper.createElement('div', 'chat-user-status');

    const users = this.stateManager.getUsers();
    const user = users.find((u) => u.login === userLogin);
    const isOnline = user?.isOnline || false;

    const statusDot = DOMHelper.createElement('span', 'status-dot');
    if (isOnline) {
      statusDot.classList.add('online');
    }

    const statusText = DOMHelper.createElement(
      'span',
      'status-text',
      isOnline ? 'Online' : 'Offline'
    );

    status.append(statusDot, statusText);
    details.append(name, status);
    userInfo.append(avatar, details);
    this.chatHeader.appendChild(userInfo);
  }

  private renderMessages(userLogin: string): void {
    DOMHelper.clearChildren(this.messagesContainer);

    const messages = this.stateManager.getMessages(userLogin);

    if (messages.length === 0) {
      const startMessage = DOMHelper.createElement(
        'div',
        'dialog-start-message',
        UI_MESSAGES.DIALOG_START
      );
      this.messagesContainer.appendChild(startMessage);
      return;
    }

    const unreadCount = this.stateManager.getUnreadCount(userLogin);
    const shouldShowDivider = unreadCount > 0 && !this.shouldRemoveDivider;

    let dividerInserted = false;

    messages.forEach((message, index) => {
      if (
        shouldShowDivider &&
        !dividerInserted &&
        message.from !== this.currentUser.login &&
        !message.status.isReaded
      ) {
        this.newMessagesDivider = this.createNewMessagesDivider();
        this.messagesContainer.appendChild(this.newMessagesDivider);
        dividerInserted = true;
      }

      const messageComponent = new MessageComponent(
        message,
        this.currentUser,
        (messageId) => this.handleDeleteMessage(messageId),
        (messageId, newText) => this.handleEditMessage(messageId, newText)
      );

      this.messagesContainer.appendChild(messageComponent.render());
    });

    if (this.newMessagesDivider) {
      setTimeout(() => {
        this.scrollToDivider();
      }, 100);
    } else {
      this.scrollToBottom();
    }

    this.markMessagesAsRead(userLogin);
  }

  private createNewMessagesDivider(): HTMLElement {
    const divider = DOMHelper.createElement('div', 'new-messages-divider');
    const text = DOMHelper.createElement('span', '', UI_MESSAGES.NEW_MESSAGES_DIVIDER);
    divider.appendChild(text);
    return divider;
  }

  private scrollToDivider(): void {
    if (this.newMessagesDivider) {
      const dividerTop = this.newMessagesDivider.offsetTop;
      const containerHeight = this.messagesContainer.clientHeight;
      const scrollPosition = dividerTop - containerHeight / 2;
      this.messagesContainer.scrollTop = Math.max(0, scrollPosition);
    }
  }

  private scrollToBottom(): void {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  private removeDivider(): void {
    if (this.newMessagesDivider) {
      this.newMessagesDivider.remove();
      this.newMessagesDivider = null;
      this.shouldRemoveDivider = true;
    }
  }

  private markMessagesAsRead(userLogin: string): void {
    const messages = this.stateManager.getMessages(userLogin);

    messages.forEach((message) => {
      if (
        message.from === userLogin &&
        message.to === this.currentUser.login &&
        !message.status.isReaded
      ) {
        const readMessage: WSMessage<{ id: string }> = {
          id: null,
          type: WSMessageType.MSG_READ,
          payload: { id: message.id },
        };
        this.wsService.send(readMessage);
      }
    });
  }

  private handleDeleteMessage(messageId: string): void {
    const deleteMessage: WSMessage<{ id: string }> = {
      id: null,
      type: WSMessageType.MSG_DELETE,
      payload: { id: messageId },
    };

    this.wsService.send(deleteMessage);
  }

  private handleEditMessage(messageId: string, newText: string): void {
    const editMessage: WSMessage<{ id: string; text: string }> = {
      id: null,
      type: WSMessageType.MSG_EDIT,
      payload: {
        id: messageId,
        text: newText,
      },
    };

    this.wsService.send(editMessage);
  }

  private enableInput(): void {
    this.messageInput.disabled = false;
    this.sendButton.disabled = false;
  }

  private disableInput(): void {
    this.messageInput.disabled = true;
    this.sendButton.disabled = true;
    this.messageInput.value = '';
  }

  handleNewMessage(): void {
    const selectedUser = this.stateManager.getSelectedUser();
    if (selectedUser) {
      this.renderMessages(selectedUser);
    }
  }

  // destroy(): void {
  // }
}
