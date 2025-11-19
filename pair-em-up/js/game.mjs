import { createElement } from './createElement.mjs';

export class Game {
  constructor(mode) {
    this.mode = mode;
    this.grid = [];
    this.score = 0;
    this.targetScore = 100;
    this.selectedCells = [];
    this.timer = 0;
    this.timerInterval = null;

    this.generateGrid();

    this.showGameScreen();

    this.startTimer();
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
    } else if (this.mode === 'random') {
      const numbers = [];

      for (let i = 1; i <= 9; i++) {
        numbers.push(i);
      }
      for (let i = 11; i <= 19; i++) {
        numbers.push(String(i)[0]);
        numbers.push(String(i)[1]);
      }

      this.grid = this.shuffleArray(numbers);
    } else if (this.mode === 'chaotic') {
      for (let i = 0; i < 27; i++) {
        const randomNum = Math.floor(Math.random() * 9) + 1;
        this.grid.push(randomNum);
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

    const timerDisplay = createElement('div', ['timer-display'], '00:00');

    const gridContainer = this.createGridElement();

    const resetBtn = createElement('button', ['reset-btn'], 'Начать заново');
    resetBtn.addEventListener('click', () => {
      this.resetGame();
    });

    const menuBtn = createElement('button', ['menu-btn'], 'В меню');
    menuBtn.addEventListener('click', () => {
      this.backToMenu();
    });

    const buttonsContainer = createElement('div', ['buttons-container'], '');
    buttonsContainer.appendChild(resetBtn);
    buttonsContainer.appendChild(menuBtn);

    gameContainer.appendChild(modeTitle);
    gameContainer.appendChild(scoreDisplay);
    gameContainer.appendChild(timerDisplay);
    gameContainer.appendChild(gridContainer);
    gameContainer.appendChild(buttonsContainer);

    document.body.appendChild(gameContainer);
  }

  resetGame() {
    this.stopTimer();

    this.timer = 0;

    this.score = 0;
    this.selectedCells = [];

    this.generateGrid();

    this.showGameScreen();

    this.startTimer();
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

    const alreadySelectedIndex = this.selectedCells.indexOf(index);

    if (alreadySelectedIndex !== -1) {
      cell.classList.remove('selected');
      this.selectedCells.splice(alreadySelectedIndex, 1);
      return;
    }

    if (this.selectedCells.length >= 2) {
      return;
    }

    cell.classList.add('selected');
    this.selectedCells.push(index);

    if (this.selectedCells.length === 2) {
      setTimeout(() => {
        this.checkPair();
      }, 300);
    }
  }

  checkPair() {
    const [index1, index2] = this.selectedCells;
    const num1 = this.grid[index1];
    const num2 = this.grid[index2];

    let isValid = false;

    if (+num1 === +num2) {
      isValid = true;
    }

    if (+num1 + +num2 === 10) {
      isValid = true;
    }

    if (isValid) {
      this.removePair(index1, index2, num1, num2);
    } else {
      this.invalidPair();
    }
  }

  removePair(index1, index2, num1, num2) {
    if (num1 === num2) {
      if (num1 === 5) {
        this.score += 3;
      } else {
        this.score += 1;
      }
    } else if (num1 + num2 === 10) {
      this.score += 2;
    }

    this.grid[index1] = null;
    this.grid[index2] = null;

    this.updateDisplay();

    this.selectedCells = [];

    if (this.score >= this.targetScore) {
      this.stopTimer();

      setTimeout(() => {
        console.log(`ПОБЕДА! Ваш счёт: ${this.score}`);
      }, 500);
    }
  }

  getFormattedTime() {
    const minutes = Math.floor(this.timer / 60);
    const seconds = this.timer % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
      2,
      '0'
    )}`;
  }

  invalidPair() {
    const cells = document.querySelectorAll('.grid-cell');

    this.selectedCells.forEach((index) => {
      cells[index].classList.add('error');
    });

    setTimeout(() => {
      this.selectedCells.forEach((index) => {
        cells[index].classList.remove('selected', 'error');
      });
      this.selectedCells = [];
    }, 500);
  }

  updateDisplay() {
    const scoreDisplay = document.querySelector('.score-display');
    if (scoreDisplay) {
      scoreDisplay.textContent = `Счёт: ${this.score} / ${this.targetScore}`;
    }

    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach((cell, index) => {
      if (this.grid[index] === null) {
        cell.classList.add('empty');
        cell.textContent = '';
        cell.classList.remove('selected');
      }
    });
  }

  shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
  }

  startTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }

    this.timerInterval = setInterval(() => {
      this.timer += 1;
      this.updateTimerDisplay();
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  updateTimerDisplay() {
    const minutes = Math.floor(this.timer / 60);
    const seconds = this.timer % 60;

    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
      seconds
    ).padStart(2, '0')}`;

    const timerElement = document.querySelector('.timer-display');
    if (timerElement) {
      timerElement.textContent = `${formattedTime}`;
    }
  }

  backToMenu() {
    this.stopTimer();

    document.body.innerHTML = '';

    if (window.initStartScreen) {
      window.initStartScreen();
    }
  }
}
