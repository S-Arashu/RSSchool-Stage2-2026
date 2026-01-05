import type { VoidCallback } from '../models/types';
import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

export class GameView extends BaseView {
  private userName = '';

  private sourceWords: string[] = [];

  private resultWords: string[] = [];

  private showContinueButton = false;

  private logoutCallback: VoidCallback | null = null;

  private wordClickCallback: ((word: string, isFromResult: boolean) => void) | null = null;

  private continueCallback: VoidCallback | null = null;

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'game-screen');
  }

  public setUserName(name: string): void {
    this.userName = name;
  }

  public setWords(sourceWords: string[], resultWords: string[]): void {
    this.sourceWords = sourceWords;
    this.resultWords = resultWords;
  }

  public setShowContinueButton(show: boolean): void {
    this.showContinueButton = show;
  }

  public onLogout(callback: VoidCallback): void {
    this.logoutCallback = callback;
  }

  public onWordClick(callback: (word: string, isFromResult: boolean) => void): void {
    this.wordClickCallback = callback;
  }

  public onContinue(callback: VoidCallback): void {
    this.continueCallback = callback;
  }

  public render(): void {
    this.clear();

    const wrapper = createElement('div', {
      className: 'game-wrapper',
    });

    const header = createElement('header', {
      className: 'game-header',
    });

    const greeting = createElement('div', {
      className: 'game-greeting',
      textContent: `Hello, ${this.userName}!`,
    });

    const logoutButton = createElement('button', {
      className: 'logout-button',
      textContent: 'Logout',
      attributes: { type: 'button' },
    }) as HTMLButtonElement;

    logoutButton.addEventListener('click', () => {
      this.handleLogout();
    });

    header.appendChild(greeting);
    header.appendChild(logoutButton);

    const content = createElement('div', {
      className: 'game-content',
    });

    const resultSection = createElement('div', {
      className: 'game-section',
    });

    const resultTitle = createElement('h2', {
      className: 'section-title',
      textContent: 'Result',
    });

    const resultBlock = createElement('div', {
      className: 'word-block result-block',
      attributes: { 'data-block': 'result' },
    });

    if (this.resultWords.length === 0) {
      const placeholder = createElement('div', {
        className: 'block-placeholder',
        textContent: 'Click words below to build a sentence',
      });
      resultBlock.appendChild(placeholder);
    } else {
      this.resultWords.forEach((word) => {
        const wordCard = this.createWordCard(word, true);
        resultBlock.appendChild(wordCard);
      });
    }

    resultSection.appendChild(resultTitle);
    resultSection.appendChild(resultBlock);

    const sourceSection = createElement('div', {
      className: 'game-section',
    });

    const sourceTitle = createElement('h2', {
      className: 'section-title',
      textContent: 'Words',
    });

    const sourceBlock = createElement('div', {
      className: 'word-block source-block',
      attributes: { 'data-block': 'source' },
    });

    this.sourceWords.forEach((word) => {
      const wordCard = this.createWordCard(word, false);
      sourceBlock.appendChild(wordCard);
    });

    sourceSection.appendChild(sourceTitle);
    sourceSection.appendChild(sourceBlock);

    content.appendChild(resultSection);
    content.appendChild(sourceSection);

    if (this.showContinueButton) {
      const controlPanel = createElement('div', {
        className: 'control-panel',
      });

      const continueButton = createElement('button', {
        className: 'control-button continue-button',
        textContent: 'Continue',
        attributes: { type: 'button' },
      }) as HTMLButtonElement;

      continueButton.addEventListener('click', () => {
        this.handleContinue();
      });

      controlPanel.appendChild(continueButton);
      content.appendChild(controlPanel);
    }

    wrapper.appendChild(header);
    wrapper.appendChild(content);
    this.container.appendChild(wrapper);
  }

  private createWordCard(word: string, isFromResult: boolean): HTMLElement {
    const card = createElement('button', {
      className: 'word-card',
      textContent: word,
      attributes: {
        type: 'button',
        'data-word': word,
      },
    });

    if (isFromResult) {
      card.classList.add('in-result');
    }

    card.addEventListener('click', () => {
      if (this.wordClickCallback) {
        this.wordClickCallback(word, isFromResult);
      }
    });

    return card;
  }

  private handleLogout(): void {
    if (this.logoutCallback) {
      this.logoutCallback();
    }
  }

  private handleContinue(): void {
    if (this.continueCallback) {
      this.continueCallback();
    }
  }
}
