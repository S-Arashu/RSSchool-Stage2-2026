import type { VoidCallback } from '../models/types';
import { ProgressService } from '../services/ProgressService';
import { createElement } from '../utils/CreateElement';

import { BaseView } from './BaseView';

interface LevelSelectionCallbacks {
  onLevelSelect: (level: number, round: number) => void;
  onLogout: VoidCallback;
}
const levels = 6;
export class LevelSelectionView extends BaseView {
  private userName = '';

  private availableLevels = levels;

  private roundsPerLevel: number[] = [];

  private selectedLevel = 1;

  private selectedRound = 0;

  private callbacks: LevelSelectionCallbacks | null = null;

  private completedRounds: Set<string> = new Set();

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'level-selection-screen');
    this.loadCompletedRounds();
  }

  private loadCompletedRounds(): void {
    for (let level = 1; level <= this.availableLevels; level += 1) {
      const completed = ProgressService.getCompletedRoundsForLevel(level);
      completed.forEach((round) => {
        this.completedRounds.add(`${level}-${round}`);
      });
    }
  }

  private isRoundCompleted(level: number, round: number): boolean {
    return this.completedRounds.has(`${level}-${round}`);
  }

  public setUserName(name: string): void {
    this.userName = name;
  }

  public setRoundsPerLevel(rounds: number[]): void {
    this.roundsPerLevel = rounds;
  }

  public setCallbacks(callbacks: LevelSelectionCallbacks): void {
    this.callbacks = callbacks;
  }

  public setSelectedLevelAndRound(level: number, round: number): void {
    this.selectedLevel = level;
    this.selectedRound = round;
  }

  public render(): void {
    this.clear();
    const wrapper = createElement('div', {
      className: 'level-selection-wrapper',
    });
    const header = createElement('header', {
      className: 'level-selection-header',
    });
    const greeting = createElement('div', {
      className: 'level-selection-greeting',
      textContent: `Hello, ${this.userName}!`,
    });
    const logoutButton = createElement('button', {
      className: 'logout-button',
      textContent: 'Logout',
      attributes: { type: 'button' },
    }) as HTMLButtonElement;
    logoutButton.addEventListener('click', () => {
      if (this.callbacks) {
        this.callbacks.onLogout();
      }
    });
    header.appendChild(greeting);
    header.appendChild(logoutButton);
    const content = createElement('div', {
      className: 'level-selection-content',
    });
    const card = createElement('div', {
      className: 'level-selection-card',
    });
    const title = createElement('h1', {
      className: 'level-selection-title',
      textContent: 'Select Difficulty Level',
    });
    card.appendChild(title);
    const levelsGrid = createElement('div', {
      className: 'levels-grid',
    });
    for (let level = 1; level <= this.availableLevels; level += 1) {
      const levelButton = createElement('button', {
        className: `level-button ${this.selectedLevel === level ? 'selected' : ''}`,
        textContent: `Level ${level}`,
        attributes: {
          type: 'button',
          'data-level': level.toString(),
        },
      }) as HTMLButtonElement;
      levelButton.addEventListener('click', () => {
        this.selectedLevel = level;
        this.selectedRound = 0;
        this.render();
      });
      levelsGrid.appendChild(levelButton);
    }
    card.appendChild(levelsGrid);
    if (this.roundsPerLevel[this.selectedLevel - 1]) {
      const roundsSection = createElement('div', {
        className: 'rounds-section',
      });
      const roundsTitle = createElement('h2', {
        className: 'rounds-title',
        textContent: `Select Round (Level ${this.selectedLevel})`,
      });
      roundsSection.appendChild(roundsTitle);
      const roundsGrid = createElement('div', {
        className: 'rounds-grid',
      });
      const totalRounds = this.roundsPerLevel[this.selectedLevel - 1]!;
      for (let round = 0; round < totalRounds; round += 1) {
        const isCompleted = this.isRoundCompleted(this.selectedLevel, round);
        let roundClassName = `round-button ${this.selectedRound === round ? 'selected' : ''}`;
        if (isCompleted) {
          roundClassName += ' completed';
        }
        const roundButton = createElement('button', {
          className: roundClassName,
          attributes: {
            type: 'button',
            'data-round': round.toString(),
          },
        }) as HTMLButtonElement;
        if (isCompleted) {
          const checkIcon = createElement('span', {
            className: 'round-check-icon',
            textContent: '✓',
          });
          roundButton.appendChild(checkIcon);
        }
        const roundText = createElement('span', {
          textContent: `Round ${round + 1}`,
        });
        roundButton.appendChild(roundText);
        roundButton.addEventListener('click', () => {
          this.selectedRound = round;
          this.render();
        });
        roundsGrid.appendChild(roundButton);
      }
      roundsSection.appendChild(roundsGrid);
      card.appendChild(roundsSection);
      const startButton = createElement('button', {
        className: 'start-game-button',
        textContent: 'Start Game',
        attributes: { type: 'button' },
      }) as HTMLButtonElement;
      startButton.addEventListener('click', () => {
        if (this.callbacks) {
          this.callbacks.onLevelSelect(this.selectedLevel, this.selectedRound);
        }
      });
      card.appendChild(startButton);
    }
    content.appendChild(card);
    wrapper.appendChild(header);
    wrapper.appendChild(content);
    this.container.appendChild(wrapper);
  }
}
