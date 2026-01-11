import type { VoidCallback } from '../models/types';
import { HintsService } from '../services/HintsService';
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

  private audioUrl = '';

  private backgroundImageUrl = '';

  private showTranslationHint = HintsService.loadHints().showTranslation;

  private showAudioHint = HintsService.loadHints().showAudio;

  private showBackgroundHint = HintsService.loadHints().showBackground;

  private isSentenceCorrect = false;

  private isAudioPlaying = false;

  private currentAudio: HTMLAudioElement | null = null;

  private completedSentences: { words: string[]; isKnown: boolean }[] = [];

  private isRoundComplete = false;

  private showFullImage = false;

  private imageInfo: { author: string; year: string; name: string } | null = null;

  private logoutCallback: VoidCallback | null = null;

  private wordClickCallback: ((word: string, isFromResult: boolean) => void) | null = null;

  private continueCallback: VoidCallback | null = null;

  private checkCallback: VoidCallback | null = null;

  private autoCompleteCallback: VoidCallback | null = null;

  private returnToLevelSelectionCallback: VoidCallback | null = null;

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'game-screen');
    this.loadHintsState();
  }

  private loadHintsState(): void {
    const hints = HintsService.loadHints();
    this.showTranslationHint = hints.showTranslation;
    this.showAudioHint = hints.showAudio;
    this.showBackgroundHint = hints.showBackground;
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
    this.isSentenceCorrect = show;
  }

  public setTranslation(translation: string): void {
    this.translationText = translation;
  }

  public setAudioUrl(url: string): void {
    this.audioUrl = url;
  }

  public setBackgroundImage(url: string): void {
    this.backgroundImageUrl = url;
  }

  public setShowTranslationHint(show: boolean): void {
    this.showTranslationHint = show;
  }

  public setShowAudioHint(show: boolean): void {
    this.showAudioHint = show;
  }

  public setWordPositions(positions: boolean[]): void {
    this.wordPositions = positions;
    this.isChecking = true;

    const allCorrect = positions.length > 0 && positions.every((pos) => pos === true);
    if (allCorrect) {
      this.isSentenceCorrect = true;
    }
  }

  public setCompletedSentences(sentences: { words: string[]; isKnown: boolean }[]): void {
    this.completedSentences = sentences;
  }

  public setRoundComplete(complete: boolean): void {
    this.isRoundComplete = complete;
  }

  public setShowBackgroundHint(show: boolean): void {
    this.showBackgroundHint = show;
  }

  public setImageInfo(info: { author: string; year: string; name: string } | null): void {
    this.imageInfo = info;
  }

  public setShowFullImage(show: boolean): void {
    this.showFullImage = show;
  }

  public resetCheck(): void {
    this.isChecking = false;
    this.wordPositions = [];
    this.isSentenceCorrect = false;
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

  public onReturnToLevelSelection(callback: VoidCallback): void {
    this.returnToLevelSelectionCallback = callback;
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

    const hintsPanel = createElement('div', {
      className: 'hints-panel',
    });

    const hintsTitle = createElement('h3', {
      className: 'hints-title',
      textContent: 'Hints',
    });

    const translationToggle = createElement('div', {
      className: 'hint-toggle',
    });

    const translationLabel = createElement('label', {
      className: 'toggle-label',
      textContent: 'Show Translation',
    });

    const translationCheckbox = createElement('input', {
      className: 'toggle-checkbox',
      attributes: {
        type: 'checkbox',
        ...(this.showTranslationHint ? { checked: 'true' } : {}),
      },
    }) as HTMLInputElement;

    translationCheckbox.addEventListener('change', () => {
      this.showTranslationHint = translationCheckbox.checked;
      HintsService.saveHints({
        showTranslation: this.showTranslationHint,
        showAudio: this.showAudioHint,
        showBackground: this.showBackgroundHint,
      });
      this.render();
    });

    const toggleSwitch = createElement('span', {
      className: 'toggle-switch',
    });

    translationLabel.appendChild(translationCheckbox);
    translationLabel.appendChild(toggleSwitch);
    translationToggle.appendChild(translationLabel);

    hintsPanel.appendChild(hintsTitle);
    hintsPanel.appendChild(translationToggle);

    const audioToggle = createElement('div', {
      className: 'hint-toggle',
    });

    const audioLabel = createElement('label', {
      className: 'toggle-label',
      textContent: 'Show Audio',
    });

    const audioCheckbox = createElement('input', {
      className: 'toggle-checkbox',
      attributes: {
        type: 'checkbox',
        ...(this.showAudioHint ? { checked: 'true' } : {}),
      },
    }) as HTMLInputElement;

    audioCheckbox.addEventListener('change', () => {
      this.showAudioHint = audioCheckbox.checked;
      HintsService.saveHints({
        showTranslation: this.showTranslationHint,
        showAudio: this.showAudioHint,
        showBackground: this.showBackgroundHint,
      });
      this.render();
    });

    const audioToggleSwitch = createElement('span', {
      className: 'toggle-switch',
    });

    audioLabel.appendChild(audioCheckbox);
    audioLabel.appendChild(audioToggleSwitch);
    audioToggle.appendChild(audioLabel);

    hintsPanel.appendChild(audioToggle);

    const backgroundToggle = createElement('div', {
      className: 'hint-toggle',
    });

    const backgroundLabel = createElement('label', {
      className: 'toggle-label',
      textContent: 'Show Background Image',
    });

    const backgroundCheckbox = createElement('input', {
      className: 'toggle-checkbox',
      attributes: {
        type: 'checkbox',
        ...(this.showBackgroundHint ? { checked: 'true' } : {}),
      },
    }) as HTMLInputElement;

    backgroundCheckbox.addEventListener('change', () => {
      this.showBackgroundHint = backgroundCheckbox.checked;
      HintsService.saveHints({
        showTranslation: this.showTranslationHint,
        showAudio: this.showAudioHint,
        showBackground: this.showBackgroundHint,
      });
      this.render();
    });

    const backgroundToggleSwitch = createElement('span', {
      className: 'toggle-switch',
    });

    backgroundLabel.appendChild(backgroundCheckbox);
    backgroundLabel.appendChild(backgroundToggleSwitch);
    backgroundToggle.appendChild(backgroundLabel);

    hintsPanel.appendChild(backgroundToggle);
    content.appendChild(hintsPanel);

    if (this.translationText && (this.showTranslationHint || this.isSentenceCorrect)) {
      const hintSection = createElement('div', {
        className: 'hint-section',
      });

      const hintHeader = createElement('div', {
        className: 'hint-header',
      });

      const hintTitle = createElement('h3', {
        className: 'hint-title',
        textContent: 'Translation:',
      });

      if (this.audioUrl && (this.showAudioHint || this.isSentenceCorrect)) {
        const audioButton = createElement('button', {
          className: `audio-button ${this.isAudioPlaying ? 'playing' : ''}`,
          attributes: {
            type: 'button',
            title: 'Play pronunciation',
          },
        }) as HTMLButtonElement;

        audioButton.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        `;

        audioButton.addEventListener('click', () => {
          this.playAudio();
        });

        hintHeader.appendChild(hintTitle);
        hintHeader.appendChild(audioButton);
      } else {
        hintHeader.appendChild(hintTitle);
      }

      const hintText = createElement('p', {
        className: 'hint-text',
        textContent: this.translationText,
      });

      hintSection.appendChild(hintHeader);
      hintSection.appendChild(hintText);
      content.appendChild(hintSection);
    }

    if (this.completedSentences.length > 0) {
      const completedSection = createElement('div', {
        className: `completed-section ${this.showFullImage ? 'full-image-mode' : ''}`,
      });

      if (!this.showFullImage) {
        const completedTitle = createElement('h2', {
          className: 'section-title',
          textContent: `Completed Sentences (${this.completedSentences.length}/10)`,
        });
        completedSection.appendChild(completedTitle);
      }

      this.completedSentences.forEach((sentence, sentenceIndex) => {
        const sentenceRow = createElement('div', {
          className: `completed-sentence-row ${this.showFullImage ? 'full-image' : ''}`,
        });

        sentence.words.forEach((word, wordIndex) => {
          const wordCard = this.createCompletedWordCard(
            word,
            wordIndex,
            sentence.words.length,
            sentenceIndex
          );
          sentenceRow.appendChild(wordCard);
        });

        completedSection.appendChild(sentenceRow);
      });

      if (this.showFullImage && this.imageInfo) {
        const imageInfoSection = createElement('div', {
          className: 'image-info-section',
        });

        const imageInfoTitle = createElement('h3', {
          className: 'image-info-title',
          textContent: 'Artwork Information',
        });

        const imageInfoContent = createElement('div', {
          className: 'image-info-content',
        });

        const imageName = createElement('p', {
          className: 'image-info-item',
        });
        const nameLabel = createElement('span', {
          className: 'image-info-label',
          textContent: 'Title: ',
        });
        const nameValue = createElement('span', {
          className: 'image-info-value',
          textContent: this.imageInfo.name,
        });
        imageName.appendChild(nameLabel);
        imageName.appendChild(nameValue);

        const imageAuthor = createElement('p', {
          className: 'image-info-item',
        });
        const authorLabel = createElement('span', {
          className: 'image-info-label',
          textContent: 'Author: ',
        });
        const authorValue = createElement('span', {
          className: 'image-info-value',
          textContent: this.imageInfo.author,
        });
        imageAuthor.appendChild(authorLabel);
        imageAuthor.appendChild(authorValue);

        const imageYear = createElement('p', {
          className: 'image-info-item',
        });
        const yearLabel = createElement('span', {
          className: 'image-info-label',
          textContent: 'Year: ',
        });
        const yearValue = createElement('span', {
          className: 'image-info-value',
          textContent: this.imageInfo.year,
        });
        imageYear.appendChild(yearLabel);
        imageYear.appendChild(yearValue);

        imageInfoContent.appendChild(imageName);
        imageInfoContent.appendChild(imageAuthor);
        imageInfoContent.appendChild(imageYear);

        imageInfoSection.appendChild(imageInfoTitle);
        imageInfoSection.appendChild(imageInfoContent);

        completedSection.appendChild(imageInfoSection);
      }

      content.appendChild(completedSection);

      // const completedTitle = createElement('h2', {
      //   className: 'section-title',
      //   textContent: `Completed Sentences (${this.completedSentences.length}/10)`,
      // });

      // completedSection.appendChild(completedTitle);

      // this.completedSentences.forEach((sentence, sentenceIndex) => {
      //   const sentenceRow = createElement('div', {
      //     className: 'completed-sentence-row',
      //   });

      //   sentence.words.forEach((word, wordIndex) => {
      //     const wordCard = this.createCompletedWordCard(
      //       word,
      //       wordIndex,
      //       sentence.words.length,
      //       sentenceIndex
      //     );
      //     sentenceRow.appendChild(wordCard);
      //   });

      //   completedSection.appendChild(sentenceRow);
      // });

      // content.appendChild(completedSection);
    }

    if (!this.showFullImage) {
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
        this.resultWords.forEach((word, index) => {
          const wordCard = this.createWordCard(word, true, index);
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
        const wordCard = this.createWordCard(word, false, -1);
        sourceBlock.appendChild(wordCard);
      });

      sourceSection.appendChild(sourceTitle);
      sourceSection.appendChild(sourceBlock);

      this.addDropHandlers(resultBlock, true);
      this.addDropHandlers(sourceBlock, false);

      content.appendChild(resultSection);
      content.appendChild(sourceSection);
    }

    const controlPanel = createElement('div', {
      className: 'control-panel',
    });

    if (this.showContinueButton) {
      let buttonText: string;

      if (this.showFullImage) {
        buttonText = 'Next Round';
      } else if (this.isRoundComplete) {
        buttonText = 'View Results';
      } else {
        buttonText = 'Continue';
      }

      const continueButton = createElement('button', {
        className: 'control-button continue-button',
        textContent: buttonText,
        attributes: { type: 'button' },
      }) as HTMLButtonElement;

      continueButton.addEventListener('click', () => {
        if (this.showFullImage && this.returnToLevelSelectionCallback) {
          this.returnToLevelSelectionCallback();
        } else {
          this.handleContinue();
        }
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

  private createWordCard(word: string, isFromResult: boolean, wordIndex: number): HTMLElement {
    const index = wordIndex >= 0 ? wordIndex : this.resultWords.indexOf(word);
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
    }) as HTMLButtonElement;

    const shouldShowBackground =
      isFromResult &&
      this.backgroundImageUrl &&
      index !== -1 &&
      (this.showBackgroundHint || this.isSentenceCorrect);

    if (shouldShowBackground) {
      const totalWords = this.resultWords.length;
      const width = 100;

      if (totalWords > 0) {
        const widthPercent = totalWords * width;
        const positionPercent = (index / totalWords) * width;

        card.style.backgroundImage = `url("${this.backgroundImageUrl}")`;
        card.style.backgroundSize = `${widthPercent}% 100%`;
        card.style.backgroundPosition = `${positionPercent}% center`;
        card.style.backgroundRepeat = 'no-repeat';
      }
    }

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

  private playAudio(): void {
    if (!this.audioUrl) return;

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }

    this.currentAudio = new Audio(this.audioUrl);

    this.isAudioPlaying = true;
    this.updateAudioButton();

    this.currentAudio.play().catch((error) => {
      this.isAudioPlaying = false;
      this.updateAudioButton();
      throw new Error(`Error playing audio: ${error}`);
    });

    this.currentAudio.addEventListener('ended', () => {
      this.isAudioPlaying = false;
      this.currentAudio = null;
      this.updateAudioButton();
    });

    this.currentAudio.addEventListener('error', () => {
      this.isAudioPlaying = false;
      this.currentAudio = null;
      this.updateAudioButton();
    });
  }

  private updateAudioButton(): void {
    const audioButton = document.querySelector('.audio-button');
    if (audioButton) {
      if (this.isAudioPlaying) {
        audioButton.classList.add('playing');
      } else {
        audioButton.classList.remove('playing');
      }
    }
  }

  private createCompletedWordCard(
    word: string,
    wordIndex: number,
    totalWords: number,
    sentenceIndex: number
  ): HTMLElement {
    const card = createElement('div', {
      className: 'completed-word-card',
      textContent: word,
    });

    if (this.backgroundImageUrl) {
      const totalSentences = 10;
      const bgSize = 100;

      const posX = (wordIndex / totalWords) * bgSize;

      const posY = (sentenceIndex / totalSentences) * bgSize;

      card.style.backgroundImage = `url("${this.backgroundImageUrl}")`;
      card.style.backgroundSize = `${totalWords * bgSize}% ${totalSentences * bgSize}%`;
      card.style.backgroundPosition = `${posX}% ${posY}%`;
      card.style.backgroundRepeat = 'no-repeat';
    }

    return card;
  }
}
