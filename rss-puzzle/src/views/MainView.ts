import type { VoidCallback } from '../models/types';
import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

export class MainView extends BaseView {
  private userName = '';

  private logoutCallback: VoidCallback | null = null;

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'main-screen');
  }

  public setUserName(name: string): void {
    this.userName = name;
  }

  public onLogout(callback: VoidCallback): void {
    this.logoutCallback = callback;
  }

  public render(): void {
    this.clear();

    const wrapper = createElement('div', {
      className: 'main-wrapper',
    });

    const header = createElement('header', {
      className: 'main-header',
    });

    const greeting = createElement('div', {
      className: 'main-greeting',
      textContent: `Hello, ${this.userName}!`,
    });

    const logoutButton = createElement('button', {
      className: 'logout-button',
      textContent: 'Logout',
      attributes: {
        type: 'button',
      },
    }) as HTMLButtonElement;

    logoutButton.addEventListener('click', () => {
      this.handleLogout();
    });

    header.appendChild(greeting);
    header.appendChild(logoutButton);

    const content = createElement('div', {
      className: 'main-content',
    });

    const message = createElement('div', {
      className: 'main-message',
      textContent: `Hello, ${this.userName}! Game coming soon...`,
    });

    content.appendChild(message);

    wrapper.appendChild(header);
    wrapper.appendChild(content);
    this.container.appendChild(wrapper);
  }

  private handleLogout(): void {
    if (this.logoutCallback) {
      this.logoutCallback();
    }
  }
}
