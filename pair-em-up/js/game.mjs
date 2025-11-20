import { createElement } from './createElement.mjs';
import { saveGameState } from './storage.mjs';
import { deleteSavedGame } from './storage.mjs';
import { audioManager } from './audio.mjs';
import { saveGameResult } from './storage.mjs';

export class Game {
  constructor(mode) {
    this.mode = mode;
    this.grid = [];
    this.score = 0;
    this.targetScore = 100;
    this.selectedCells = [];
    this.timer = 0;
    this.timerInterval = null;
    this.assists = {
      hints: Infinity,
      revert: false,
      addNumbers: 10,
      shuffle: 5,
      eraser: 5,
    };

    this.moveHistory = [];

    this.eraserMode = false;
    this.nextNumber = 20;
    this.movesCount = 0;

    this.generateGrid();

    this.showGameScreen();

    this.startTimer();

    window.addEventListener('beforeunload', () => {
      this.saveGame();
    });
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

    const settingsIconBtn = createElement(
      'button',
      ['settings-icon-btn'],
      '⚙️'
    );
    settingsIconBtn.addEventListener('click', () => {
      if (window.openSettings) {
        window.openSettings();
      }
    });
    gameContainer.appendChild(settingsIconBtn);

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

    const infoPanel = createElement('div', ['info-panel'], '');

    const movesDisplay = createElement('div', ['info-item'], '');
    movesDisplay.innerHTML = `<span>Ходов:</span> <strong>${this.movesCount}</strong>`;

    const availableMovesDisplay = createElement(
      'div',
      ['info-item', 'available-moves'],
      ''
    );
    const availCount = this.findAvailableMoves().length;
    const displayCount = availCount > 5 ? '5+' : availCount;
    availableMovesDisplay.innerHTML = `<span>💡 Доступно:</span> <strong>${displayCount}</strong>`;

    infoPanel.appendChild(movesDisplay);
    infoPanel.appendChild(availableMovesDisplay);

    const assistsContainer = this.createAssistsPanel();

    const gridContainer = this.createGridElement();

    const resetBtn = createElement('button', ['reset-btn'], 'Начать заново');
    resetBtn.addEventListener('click', () => {
      this.resetGame();
    });

    const saveBtn = createElement('button', ['save-btn'], 'Сохранить');
    saveBtn.addEventListener('click', () => {
      this.saveGame();
    });

    const menuBtn = createElement('button', ['menu-btn'], 'В меню');
    menuBtn.addEventListener('click', () => {
      this.backToMenu();
    });

    const buttonsContainer = createElement('div', ['buttons-container'], '');
    buttonsContainer.appendChild(saveBtn);
    buttonsContainer.appendChild(resetBtn);
    buttonsContainer.appendChild(menuBtn);

    gameContainer.appendChild(modeTitle);
    gameContainer.appendChild(scoreDisplay);
    gameContainer.appendChild(timerDisplay);
    gameContainer.appendChild(infoPanel);
    gameContainer.appendChild(assistsContainer);
    gameContainer.appendChild(gridContainer);
    gameContainer.appendChild(buttonsContainer);

    document.body.appendChild(gameContainer);
  }

  createAssistsPanel() {
    const panel = createElement('div', ['assists-panel'], '');

    const addBtn = createElement('button', ['assist-btn', 'add-btn'], '');
    addBtn.innerHTML = `<br><span class="assist-label">Добавить (${this.assists.addNumbers})</span>`;
    addBtn.disabled = this.assists.addNumbers === 0;
    addBtn.addEventListener('click', () => {
      this.useAddNumbers();
    });

    const hintBtn = createElement('button', ['assist-btn', 'hint-btn'], '');
    hintBtn.innerHTML = '<br><span class="assist-label">Подсказка</span>';
    hintBtn.addEventListener('click', () => {
      this.useHint();
    });

    const revertBtn = createElement('button', ['assist-btn', 'revert-btn'], '');
    revertBtn.innerHTML = '<br><span class="assist-label">Отмена</span>';
    revertBtn.disabled = !this.assists.revert;
    revertBtn.addEventListener('click', () => {
      this.useRevert();
    });

    const shuffleBtn = createElement(
      'button',
      ['assist-btn', 'shuffle-btn'],
      ''
    );
    shuffleBtn.innerHTML = `<br><span class="assist-label">Shuffle (${this.assists.shuffle})</span>`;
    shuffleBtn.disabled = this.assists.shuffle === 0;
    shuffleBtn.addEventListener('click', () => {
      this.useShuffle();
    });

    const eraserBtn = createElement('button', ['assist-btn', 'eraser-btn'], '');
    eraserBtn.innerHTML = `<br><span class="assist-label">Ластик (${this.assists.eraser})</span>`;
    eraserBtn.disabled = this.assists.eraser === 0;
    eraserBtn.addEventListener('click', () => {
      this.useEraser();
    });

    panel.appendChild(addBtn);
    panel.appendChild(hintBtn);
    panel.appendChild(revertBtn);
    panel.appendChild(shuffleBtn);
    panel.appendChild(eraserBtn);

    return panel;
  }

  useHint() {
    this.useHintWithHighlight();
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

      if (number === null) {
        cell.classList.add('empty');
        cell.textContent = '';
      }

      gridContainer.appendChild(cell);
    });

    return gridContainer;
  }

  handleCellClick(index) {
    if (this.grid[index] === null) {
      return;
    }

    if (this.eraserMode) {
      this.eraseCell(index);
      return;
    }

    const cells = document.querySelectorAll('.grid-cell');
    const cell = cells[index];

    const alreadySelectedIndex = this.selectedCells.indexOf(index);

    if (alreadySelectedIndex !== -1) {
      cell.classList.remove('selected');
      this.selectedCells.splice(alreadySelectedIndex, 1);
      audioManager.play('select');
      return;
    }

    if (this.selectedCells.length >= 2) {
      return;
    }

    cell.classList.add('selected');
    this.selectedCells.push(index);
    audioManager.play('select');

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

    if (isValid && this.canConnect(index1, index2)) {
      audioManager.play('success');
      this.removePair(index1, index2, num1, num2);
    } else {
      audioManager.play('error');
      this.invalidPair();
    }
  }

  removePair(index1, index2, num1, num2) {
    this.moveHistory.push({
      index1: index1,
      index2: index2,
      num1: num1,
      num2: num2,
      score: this.score,
    });

    this.assists.revert = true;
    this.updateAssistsPanel();
    this.movesCount++;

    if (+num1 === +num2) {
      if (+num1 === 5) {
        this.score += 3;
      } else {
        this.score += 1;
      }
    } else if (+num1 + +num2 === 10) {
      this.score += 2;
    }

    this.grid[index1] = null;
    this.grid[index2] = null;
    this.useHint();
    this.updateDisplay();

    this.selectedCells = [];

    if (this.score >= this.targetScore) {
      this.stopTimer();

      deleteSavedGame();
      audioManager.play('win');

      saveGameResult({
        mode: this.mode,
        score: this.score,
        time: this.timer,
        won: true,
        moves: this.movesCount,
      });

      setTimeout(() => {
        this.showGameOverModal(true);
      }, 500);
    } else {
      setTimeout(() => {
        this.checkGameOver();
      }, 100);
    }
  }

  checkGameOver() {
    const availableMoves = this.findAvailableMoves();
    const hasAssists = this.hasAvailableAssists();

    if (availableMoves.length === 0 && !hasAssists) {
      this.stopTimer();

      deleteSavedGame();
      audioManager.play('lose');

      saveGameResult({
        mode: this.mode,
        score: this.score,
        time: this.timer,
        won: false,
        moves: this.movesCount,
      });

      setTimeout(() => {
        this.showGameOverModal(false);
      }, 300);
      return;
    }

    const maxCells = 50 * 9;
    if (this.grid.length >= maxCells && availableMoves.length === 0) {
      this.stopTimer();

      deleteSavedGame();
      audioManager.play('lose');

      saveGameResult({
        mode: this.mode,
        score: this.score,
        time: this.timer,
        won: false,
        moves: this.movesCount,
      });

      setTimeout(() => {
        this.showGameOverModal(false);
      }, 300);
    }
  }

  hasAvailableAssists() {
    return (
      this.assists.addNumbers > 0 ||
      this.assists.shuffle > 0 ||
      this.assists.eraser > 0
    );
  }

  showGameOverModal(isWin) {
    const modal = createElement('div', ['game-over-modal'], '');

    const modalContent = createElement('div', ['modal-content'], '');

    const title = createElement(
      'h2',
      ['modal-title'],
      isWin ? '🎉 Поздравляем! 🎉' : '😔 Игра окончена'
    );

    const message = createElement(
      'p',
      ['modal-message'],
      isWin
        ? `Вы набрали ${this.score} очков и достигли цели!`
        : `Игра завершена. Ваш счёт: ${this.score}`
    );

    const stats = createElement('div', ['modal-stats'], '');
    stats.innerHTML = `
      <div>Время: ${this.getFormattedTime()}</div>
      <div>Ходов: ${this.movesCount}</div>
      <div>Режим: ${this.mode}</div>
    `;

    const buttonContainer = createElement('div', ['modal-buttons'], '');

    const menuBtn = createElement(
      'button',
      ['modal-btn', 'menu-btn'],
      'В меню'
    );
    menuBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
      this.backToMenu();
    });

    const restartBtn = createElement(
      'button',
      ['modal-btn', 'restart-btn'],
      'Играть снова'
    );
    restartBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
      this.resetGame();
    });

    buttonContainer.appendChild(restartBtn);
    buttonContainer.appendChild(menuBtn);

    modalContent.appendChild(title);
    modalContent.appendChild(message);
    modalContent.appendChild(stats);
    modalContent.appendChild(buttonContainer);

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    this.addModalStyles();
  }

  addModalStyles() {
    if (!document.querySelector('#modal-styles')) {
      const styles = createElement(
        'style',
        [],
        `
        .game-over-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        
        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          text-align: center;
          max-width: 400px;
          width: 90%;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        
        .modal-title {
          color: #2c3e50;
          margin-bottom: 1rem;
        }
        
        .modal-message {
          color: #34495e;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }
        
        .modal-stats {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          text-align: left;
        }
        
        .modal-stats div {
          margin: 0.5rem 0;
          color: #495057;
        }
        
        .modal-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .modal-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .restart-btn {
          background: #3498db;
          color: white;
        }
        
        .restart-btn:hover {
          background: #2980b9;
        }
        
        .menu-btn {
          background: #95a5a6;
          color: white;
        }
        
        .menu-btn:hover {
          background: #7f8c8d;
        }
      `
      );
      styles.id = 'modal-styles';
      document.head.appendChild(styles);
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
      } else {
        cell.textContent = this.grid[index];
        cell.classList.remove('empty');
      }
    });

    const movesDisplay = document.querySelector(
      '.info-item:first-child strong'
    );
    if (movesDisplay) {
      movesDisplay.textContent = this.movesCount;
    }

    const availableMovesDisplay = document.querySelector(
      '.available-moves strong'
    );
    if (availableMovesDisplay) {
      const availCount = this.findAvailableMoves().length;
      const displayCount = availCount > 5 ? '5+' : availCount;
      availableMovesDisplay.textContent = displayCount;
    }

    this.updateAssistsPanel();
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

  findAvailableMoves() {
    const moves = [];

    for (let i = 0; i < this.grid.length; i++) {
      if (this.grid[i] === null) continue;

      for (let j = i + 1; j < this.grid.length; j++) {
        if (this.grid[j] === null) continue;

        const num1 = this.grid[i];
        const num2 = this.grid[j];

        const isValidPair = +num1 === +num2 || +num1 + +num2 === 10;

        if (isValidPair && this.canConnect(i, j)) {
          moves.push([i, j]);
        }
      }
    }

    return moves;
  }

  canConnect(index1, index2) {
    const row1 = Math.floor(index1 / 9);
    const col1 = index1 % 9;
    const row2 = Math.floor(index2 / 9);
    const col2 = index2 % 9;

    const isAdjacent =
      (Math.abs(row1 - row2) === 1 && col1 === col2) ||
      (Math.abs(col1 - col2) === 1 && row1 === row2) ||
      (col1 === 8 && col2 === 0 && row2 === row1 + 1) ||
      (col1 === 0 && col2 === 8 && row2 === row1 - 1);

    if (isAdjacent) {
      return true;
    }

    if (row1 === row2) {
      return this.isHorizontalPathClear(index1, index2);
    }

    if (col1 === col2) {
      return this.isVerticalPathClear(index1, index2);
    }

    return this.canConnectWithOneTurn(index1, index2);
  }

  isHorizontalPathClear(index1, index2) {
    const row1 = Math.floor(index1 / 9);
    const row2 = Math.floor(index2 / 9);

    if (row1 !== row2) {
      return false;
    }

    const start = Math.min(index1, index2);
    const end = Math.max(index1, index2);

    for (let i = start + 1; i < end; i++) {
      if (this.grid[i] !== null) {
        return false;
      }
    }
    return true;
  }

  isVerticalPathClear(index1, index2) {
    const col = index1 % 9;
    const startRow = Math.floor(Math.min(index1, index2) / 9);
    const endRow = Math.floor(Math.max(index1, index2) / 9);

    for (let row = startRow + 1; row < endRow; row++) {
      const index = row * 9 + col;
      if (this.grid[index] !== null) {
        return false;
      }
    }
    return true;
  }

  canConnectWithOneTurn(index1, index2) {
    const row1 = Math.floor(index1 / 9);
    const col1 = index1 % 9;
    const row2 = Math.floor(index2 / 9);
    const col2 = index2 % 9;

    const turnPoint1 = row1 * 9 + col2;
    if (
      turnPoint1 >= 0 &&
      turnPoint1 < this.grid.length &&
      this.grid[turnPoint1] === null
    ) {
      if (
        this.isHorizontalPathClear(index1, turnPoint1) &&
        this.isVerticalPathClear(turnPoint1, index2)
      ) {
        return true;
      }
    }

    const turnPoint2 = row2 * 9 + col1;
    if (
      turnPoint2 >= 0 &&
      turnPoint2 < this.grid.length &&
      this.grid[turnPoint2] === null
    ) {
      if (
        this.isVerticalPathClear(index1, turnPoint2) &&
        this.isHorizontalPathClear(turnPoint2, index2)
      ) {
        return true;
      }
    }

    if (this.canConnectWithLineBreak(index1, index2)) {
      return true;
    }

    return false;
  }

  canConnectWithLineBreak(index1, index2) {
    const row1 = Math.floor(index1 / 9);
    const col1 = index1 % 9;
    const row2 = Math.floor(index2 / 9);
    const col2 = index2 % 9;

    if (col1 === 8 && col2 === 0 && row2 === row1 + 1) {
      return true;
    }

    if (col1 === 0 && col2 === 8 && row2 === row1 - 1) {
      return true;
    }

    return false;
  }

  updateAssistsPanel() {
    const addBtn = document.querySelector('.add-btn');
    if (addBtn) {
      addBtn.disabled = this.assists.addNumbers === 0;
      addBtn.querySelector(
        '.assist-label'
      ).textContent = `Добавить (${this.assists.addNumbers})`;
    }

    const revertBtn = document.querySelector('.revert-btn');
    if (revertBtn) {
      revertBtn.disabled = !this.assists.revert;
    }

    const shuffleBtn = document.querySelector('.shuffle-btn');
    if (shuffleBtn) {
      shuffleBtn.disabled = this.assists.shuffle === 0;
      shuffleBtn.querySelector(
        '.assist-label'
      ).textContent = `Shuffle (${this.assists.shuffle})`;
    }

    const eraserBtn = document.querySelector('.eraser-btn');
    if (eraserBtn) {
      eraserBtn.disabled = this.assists.eraser === 0;
      eraserBtn.querySelector(
        '.assist-label'
      ).textContent = `Ластик (${this.assists.eraser})`;
    }
  }

  useRevert() {
    if (this.moveHistory.length === 0) {
      return;
    }

    if (!this.assists.revert) {
      return;
    }

    const lastMove = this.moveHistory.pop();

    this.grid[lastMove.index1] = lastMove.num1;
    this.grid[lastMove.index2] = lastMove.num2;

    this.score = lastMove.score;

    this.assists.revert = false;

    this.updateDisplay();
    this.updateAssistsPanel();
  }

  useShuffle() {
    if (this.assists.shuffle === 0) {
      return;
    }

    audioManager.play('shuffle');

    const numbers = [];
    for (let i = 0; i < this.grid.length; i++) {
      if (this.grid[i] !== null) {
        numbers.push(this.grid[i]);
      }
    }

    const shuffled = this.shuffleArray(numbers);

    let shuffledIndex = 0;
    for (let i = 0; i < this.grid.length; i++) {
      if (this.grid[i] !== null) {
        this.grid[i] = shuffled[shuffledIndex];
        shuffledIndex++;
      }
    }

    this.assists.shuffle--;

    this.updateDisplay();
    this.updateAssistsPanel();
  }

  useEraser() {
    if (this.assists.eraser === 0) {
      return;
    }

    this.eraserMode = true;

    const cells = document.querySelectorAll('.grid-cell:not(.empty)');
    cells.forEach((cell) => {
      cell.classList.add('eraser-mode');
    });
  }

  eraseCell(index) {
    this.grid[index] = null;

    this.assists.eraser--;

    this.eraserMode = false;

    const cells = document.querySelectorAll('.grid-cell');
    cells.forEach((cell) => {
      cell.classList.remove('eraser-mode');
    });

    this.updateDisplay();

    setTimeout(() => {
      this.checkGameOver();
    }, 100);
  }

  useAddNumbers() {
    if (this.assists.addNumbers === 0) {
      return;
    }

    const maxCells = 50 * 9;
    if (this.grid.length >= maxCells) {
      return;
    }

    const remainingNumbers = [];
    for (let i = 0; i < this.grid.length; i++) {
      if (this.grid[i] !== null) {
        remainingNumbers.push(this.grid[i]);
      }
    }

    const count = remainingNumbers.length;

    if (count === 0) {
      return;
    }

    if (this.mode === 'classic') {
      this.addClassicNumbers(count);
    } else if (this.mode === 'random') {
      this.addRandomNumbers(count);
    } else if (this.mode === 'chaotic') {
      this.addChaoticNumbers(count);
    }

    this.assists.addNumbers--;

    this.updateDisplay();
  }

  addClassicNumbers(count) {
    for (let i = 0; i < count; i++) {
      let num = this.nextNumber;

      if (num <= 9) {
        this.grid.push(num);
      } else {
        if (num % 10 === 0) {
          num++;
        }
        const digits = String(num).split('');
        digits.forEach((digit) => {
          this.grid.push(digit);
        });
      }

      this.nextNumber = num + 1;

      if (this.grid.length >= 27 + count) break;
    }
  }

  addRandomNumbers(count) {
    const numbers = [];
    for (let i = 0; i < this.grid.length; i++) {
      if (this.grid[i] !== null) {
        numbers.push(this.grid[i]);
      }
    }

    const shuffled = this.shuffleArray(numbers);
    for (let i = 0; i < count && i < shuffled.length; i++) {
      this.grid.push(shuffled[i]);
    }
  }

  addChaoticNumbers(count) {
    for (let i = 0; i < count; i++) {
      const randomNum = Math.floor(Math.random() * 9) + 1;
      this.grid.push(randomNum);
    }
  }

  saveGame() {
    const gameState = {
      mode: this.mode,
      grid: this.grid,
      score: this.score,
      timer: this.timer,
      selectedCells: this.selectedCells,
      assists: this.assists,
      moveHistory: this.moveHistory,
      eraserMode: this.eraserMode,
      nextNumber: this.nextNumber,
      movesCount: this.movesCount,
    };

    const success = saveGameState(gameState);

    if (success) {
      console.log('Игра сохранена!');
    } else {
      console.log('Ошибка сохранения!');
    }
  }

  loadFromState(savedState) {
    this.stopTimer();

    this.grid = savedState.grid;
    this.score = savedState.score;
    this.timer = savedState.timer;
    this.selectedCells = savedState.selectedCells || [];
    this.assists = savedState.assists;
    this.moveHistory = savedState.moveHistory || [];
    this.eraserMode = savedState.eraserMode || false;
    this.nextNumber = savedState.nextNumber || 20;
    this.movesCount = savedState.movesCount || 0;

    this.showGameScreen();

    this.startTimer();

    this.updateDisplay();

    if (this.selectedCells.length > 0) {
      setTimeout(() => {
        const cells = document.querySelectorAll('.grid-cell');
        this.selectedCells.forEach((index) => {
          if (cells[index]) {
            cells[index].classList.add('selected');
          }
        });
      }, 100);
    }
  }

  useHintWithHighlight() {
    const moves = this.findAvailableMoves();
    const count = moves.length;

    if (count === 0) {
      return;
    }

    const displayCount = count > 5 ? '5+' : count;

    if (moves.length > 0) {
      const [index1, index2] = moves[0];
      const cells = document.querySelectorAll('.grid-cell');

      setTimeout(() => {
        cells[index1].classList.add('hint-highlight');
        cells[index2].classList.add('hint-highlight');
      }, 33000);

      setTimeout(() => {
        cells[index1].classList.remove('hint-highlight');
        cells[index2].classList.remove('hint-highlight');
      }, 2000);
    }
  }
}
