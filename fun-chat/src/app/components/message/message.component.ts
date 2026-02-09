import type { Message, User } from '../../models/types';
import { DateFormatter, DOMHelper } from '../../utils/helpers';
import './message.styles.css';

export class MessageComponent {
  private message: Message;
  private currentUser: User;
  private onDelete: (messageId: string) => void;
  private onEdit: (messageId: string, newText: string) => void;

  constructor(
    message: Message,
    currentUser: User,
    onDelete: (messageId: string) => void,
    onEdit: (messageId: string, newText: string) => void
  ) {
    this.message = message;
    this.currentUser = currentUser;
    this.onDelete = onDelete;
    this.onEdit = onEdit;
  }

  render(): HTMLElement {
    const isOwnMessage = this.message.from === this.currentUser.login;

    const messageElement = DOMHelper.createElement('div', 'message-wrapper');
    messageElement.classList.add(isOwnMessage ? 'own-message' : 'other-message');
    messageElement.setAttribute('data-message-id', this.message.id);

    const messageBubble = DOMHelper.createElement('div', 'message-bubble');

    const header = this.createMessageHeader(isOwnMessage);
    const text = this.createMessageText();
    const footer = this.createMessageFooter(isOwnMessage);

    messageBubble.append(header, text, footer);
    messageElement.appendChild(messageBubble);

    if (isOwnMessage) {
      const actions = this.createMessageActions();
      messageElement.appendChild(actions);
    }

    return messageElement;
  }

  private createMessageHeader(isOwnMessage: boolean): HTMLElement {
    const header = DOMHelper.createElement('div', 'message-header');

    const sender = DOMHelper.createElement(
      'span',
      'message-sender',
      isOwnMessage ? 'You' : this.message.from
    );

    header.appendChild(sender);
    return header;
  }

  private createMessageText(): HTMLElement {
    const textContainer = DOMHelper.createElement('div', 'message-text-container');

    const text = DOMHelper.createElement('p', 'message-text', this.message.text);

    if (this.message.status.isEdited) {
      const editedLabel = DOMHelper.createElement('span', 'edited-label', '(edited)');
      textContainer.append(text, editedLabel);
    } else {
      textContainer.appendChild(text);
    }

    return textContainer;
  }

  private createMessageFooter(isOwnMessage: boolean): HTMLElement {
    const footer = DOMHelper.createElement('div', 'message-footer');

    const time = DOMHelper.createElement(
      'span',
      'message-time',
      DateFormatter.FormateMessageTime(this.message.datetime)
    );

    footer.appendChild(time);

    if (isOwnMessage) {
      const status = this.createMessageStatus();
      footer.appendChild(status);
    }

    return footer;
  }

  private createMessageStatus(): HTMLElement {
    const status = DOMHelper.createElement('span', 'message-status');

    let statusText = '';
    let statusClass = '';

    if (this.message.status.isReaded) {
      statusText = '✓✓';
      statusClass = 'read';
    } else if (this.message.status.isDelivered) {
      statusText = '✓✓';
      statusClass = 'delivered';
    } else {
      statusText = '✓';
      statusClass = 'sent';
    }

    status.textContent = statusText;
    status.classList.add(statusClass);

    return status;
  }

  private createMessageActions(): HTMLElement {
    const actions = DOMHelper.createElement('div', 'message-actions');

    const editButton = DOMHelper.createElement('button', 'action-button edit-button');
    editButton.setAttribute('title', 'Edit message');

    const deleteButton = DOMHelper.createElement('button', 'action-button delete-button');
    deleteButton.setAttribute('title', 'Delete message');

    editButton.addEventListener('click', () => {
      this.handleEdit();
    });

    deleteButton.addEventListener('click', () => {
      this.handleDelete();
    });

    actions.append(editButton, deleteButton);
    return actions;
  }

  private handleEdit(): void {
    const newText = prompt('Edit your message:', this.message.text);

    if (newText !== null && newText.trim() !== '' && newText.trim() !== this.message.text) {
      this.onEdit(this.message.id, newText.trim());
    }
  }

  private handleDelete(): void {
    this.onDelete(this.message.id);
  }
}
