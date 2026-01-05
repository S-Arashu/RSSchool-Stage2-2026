import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

export class MainView extends BaseView {
  private userName = '';

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'main-screen');
  }

  public setUserName(name: string): void {
    this.userName = name;
  }

  public render(): void {
    this.clear();

    const message = createElement('div', {
      className: 'main-message',
      textContent: `Hello, ${this.userName}! Game coming soon...`,
    });

    this.container.appendChild(message);
  }
}
