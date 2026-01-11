import type { VoidCallback } from '../models/types';
import { ProgressService } from '../services/ProgressService';
import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

export class StartView extends BaseView {
  private userName = '';

  private startCallback: VoidCallback | null = null;

  private logoutCallback: VoidCallback | null = null;

  private hasProgress = false;

  private lastRound: { level: number; round: number } | null = null;

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'start-screen');
    this.lastRound = ProgressService.getLastCompletedRound();
    this.hasProgress = this.lastRound !== null;
  }

  public setUserName(name: string): void {
    this.userName = name;
  }

  public onStart(callback: VoidCallback): void {
    this.startCallback = callback;
  }

  public onLogout(callback: VoidCallback): void {
    this.logoutCallback = callback;
  }

  public render(): void {
    this.clear();
    const wrapper = createElement('div', {
      className: 'start-wrapper',
    });
    const header = createElement('header', {
      className: 'start-header',
    });
    const greeting = createElement('div', {
      className: 'start-greeting',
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
      className: 'start-content',
    });
    const card = createElement('div', {
      className: 'start-card',
    });
    const title = createElement('h1', {
      className: 'start-title',
      textContent: 'RSS Puzzle',
    });
    const description = createElement('div', {
      className: 'start-description',
    });
    const descriptionParagraph1 = createElement('p', {
      textContent:
        'Welcome to RSS Puzzle - an engaging word puzzle game that challenges your language skills!',
    });
    const descriptionParagraph2 = createElement('p', {
      textContent:
        'Assemble sentences by arranging word cards in the correct order. Each level brings new challenges and helps improve your English proficiency.',
    });
    description.appendChild(descriptionParagraph1);
    description.appendChild(descriptionParagraph2);
    if (this.hasProgress && this.lastRound) {
      const progressInfo = createElement('div', {
        className: 'progress-info',
      });
      const progressText = createElement('p', {
        className: 'progress-text',
        textContent: `You completed Level ${this.lastRound.level}, Round ${this.lastRound.round + 1}. Continue your journey!`,
      });
      progressInfo.appendChild(progressText);
      description.appendChild(progressInfo);
    }
    const startButton = createElement('button', {
      className: 'start-button',
      textContent: 'Let`s start!',
      attributes: {
        type: 'button',
      },
    }) as HTMLButtonElement;
    startButton.addEventListener('click', () => {
      this.handleStart();
    });
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(startButton);
    content.appendChild(card);
    wrapper.appendChild(header);
    wrapper.appendChild(content);
    this.container.appendChild(wrapper);
  }

  private handleStart(): void {
    if (this.startCallback) {
      this.startCallback();
    }
  }

  private handleLogout(): void {
    if (this.logoutCallback) {
      this.logoutCallback();
    }
  }
}
