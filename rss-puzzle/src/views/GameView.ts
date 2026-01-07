import type { VoidCallback } from '../models/types';
import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

export class GameView extends BaseView {
  private userName = '';

  private sourceWords: string[] = [];

  private resultWords: string[] = [];

  private wordPositions: boolean[] = [];

  private isChecking = false;

  private showContinueButton = false;

  private translationText = '';

  private logoutCallback: VoidCallback | null = null;

  private wordClickCallback: ((word: string, isFromResult: boolean) => void) | null = null;

  private continueCallback: VoidCallback | null = null;

  private checkCallback: VoidCallback | null = null;

  private autoCompleteCallback: VoidCallback | null = null;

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

  public setTranslation(translation: string): void {
    this.translationText = translation;
  }

  public setWordPositions(positions: boolean[]): void {
    this.wordPositions = positions;
    this.isChecking = true;
  }

  public resetCheck(): void {
    this.isChecking = false;
    this.wordPositions = [];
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

  public onCheck(callback: VoidCallback): void {
    this.checkCallback = callback;
  }

  public onAutoComplete(callback: VoidCallback): void {
    this.autoCompleteCallback = callback;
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

    if (this.translationText) {
      const hintSection = createElement('div', {
        className: 'hint-section',
      });

      const hintTitle = createElement('h3', {
        className: 'hint-title',
        textContent: 'Translation:',
      });

      const hintText = createElement('p', {
        className: 'hint-text',
        textContent: this.translationText,
      });

      hintSection.appendChild(hintTitle);
      hintSection.appendChild(hintText);
      content.appendChild(hintSection);
    }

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

    this.addDropHandlers(resultBlock, true);
    this.addDropHandlers(sourceBlock, false);

    content.appendChild(resultSection);
    content.appendChild(sourceSection);

    const controlPanel = createElement('div', {
      className: 'control-panel',
    });

    if (this.showContinueButton) {
      const continueButton = createElement('button', {
        className: 'control-button continue-button',
        textContent: 'Continue',
        attributes: { type: 'button' },
      }) as HTMLButtonElement;

      continueButton.addEventListener('click', () => {
        this.handleContinue();
      });

      controlPanel.appendChild(continueButton);
    } else {
      const canCheck = this.sourceWords.length === 0 && this.resultWords.length > 0;

      const autoCompleteButton = createElement('button', {
        className: 'control-button auto-complete-button',
        textContent: "I don't know",
        attributes: { type: 'button' },
      }) as HTMLButtonElement;

      autoCompleteButton.addEventListener('click', () => {
        this.handleAutoComplete();
      });

      const checkButton = createElement('button', {
        className: `control-button check-button ${canCheck ? '' : 'disabled'}`,
        textContent: 'Check',
        attributes: {
          type: 'button',
          ...(canCheck ? {} : { disabled: 'true' }),
        },
      }) as HTMLButtonElement;

      checkButton.addEventListener('click', () => {
        this.handleCheck();
      });

      controlPanel.appendChild(autoCompleteButton);
      controlPanel.appendChild(checkButton);
    }

    content.appendChild(controlPanel);

    wrapper.appendChild(header);
    wrapper.appendChild(content);
    this.container.appendChild(wrapper);
  }

  private createWordCard(word: string, isFromResult: boolean): HTMLElement {
    const index = this.resultWords.indexOf(word);
    const isCorrect =
      this.isChecking && isFromResult && index !== -1 ? this.wordPositions[index] : null;

    let className = 'word-card';

    if (isFromResult) {
      className += ' in-result';
    }

    if (isCorrect === true) {
      className += ' correct';
    } else if (isCorrect === false) {
      className += ' incorrect';
    }

    const card = createElement('button', {
      className,
      textContent: word,
      attributes: {
        type: 'button',
        'data-word': word,
        draggable: 'true',
      },
    });

    card.addEventListener('click', () => {
      if (this.wordClickCallback) {
        this.wordClickCallback(word, isFromResult);
      }
    });

    card.addEventListener('dragstart', (e: DragEvent) => {
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', word);
        e.dataTransfer.setData('isFromResult', isFromResult.toString());
        card.classList.add('dragging');
      }
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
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

  private handleCheck(): void {
    if (this.checkCallback) {
      this.checkCallback();
    }
  }

  private handleAutoComplete(): void {
    if (this.autoCompleteCallback) {
      this.autoCompleteCallback();
    }
  }

  private addDropHandlers(block: HTMLElement, isResultBlock: boolean): void {
    block.addEventListener('dragover', (e: DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move';
      }
      block.classList.add('drag-over');
    });

    block.addEventListener('dragleave', (event: DragEvent) => {
      const rect = block.getBoundingClientRect();
      const x = event.clientX;
      const y = event.clientY;

      if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
        block.classList.remove('drag-over');
      }
    });

    block.addEventListener('drop', (e: DragEvent) => {
      e.preventDefault();
      block.classList.remove('drag-over');

      if (!e.dataTransfer) return;

      const word = e.dataTransfer.getData('text/plain');
      const isFromResult = e.dataTransfer.getData('isFromResult') === 'true';

      if (this.wordClickCallback && isFromResult !== isResultBlock) {
        this.wordClickCallback(word, isFromResult);
      }
    });
  }
}
