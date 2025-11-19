import { createElement } from './createElement.mjs';

export class Game {
  constructor(mode) {
    this.mode = mode;
    this.grid = [];
    this.score = 0;
    this.targetScore = 100;

    this.generateGrid();

    this.showGameScreen();
  }

  generateGrid() {
    this.grid = [];

    if (this.mode === 'classic') {
      for (let i = 1; i <= 9; i++) {
        this.grid.push(i);
      }
      for (let i = 11; i <= 19; i++) {
        this.grid.push(String(i)[0]);
        this.grid.push(String(i)[1]);
      }
    }
  }

  showGameScreen() {
    document.body.innerHTML = '';

    const gameContainer = createElement('div', ['game-container'], '');

    const modeTitle = createElement(
      'h2',
      ['mode-title'],
      `Режим: ${this.mode}`
    );

    const scoreDisplay = createElement(
      'div',
      ['score-display'],
      `Счёт: ${this.score} / ${this.targetScore}`
    );

    const gridContainer = this.createGridElement();

    gameContainer.appendChild(modeTitle);
    gameContainer.appendChild(scoreDisplay);
    gameContainer.appendChild(gridContainer);

    document.body.appendChild(gameContainer);
  }

  createGridElement() {
    const gridContainer = createElement('div', ['grid-container'], '');

    this.grid.forEach((number, index) => {
      const cell = createElement('div', ['grid-cell'], number);
      cell.dataset.index = index;

      cell.addEventListener('click', () => {
        this.handleCellClick(index);
      });

      gridContainer.appendChild(cell);
    });

    return gridContainer;
  }

  handleCellClick(index) {
    if (this.grid[index] === null) {
      return;
    }

    const cells = document.querySelectorAll('.grid-cell');
    const cell = cells[index];

    if (cell.classList.contains('selected')) {
      cell.classList.remove('selected');
    } else {
      cell.classList.add('selected');
    }
  }
}
