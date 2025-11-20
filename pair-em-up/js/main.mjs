import { createElement } from './createElement.mjs';
import { Game } from './game.mjs';
import { hasSavedGame } from './storage.mjs';
import { loadGameState } from './storage.mjs';
import { loadSettings } from './storage.mjs';
import { audioManager } from './audio.mjs';
import { saveSettings } from './storage.mjs';
import { loadGameResults } from './storage.mjs';
import { clearGameResults } from './storage.mjs';

window.openSettings = openSettings;

function createStartScreen() {
  const appContainer = createElement('div', ['app-container'], '');

  const title = createElement('h1', ['game-title'], "Pair 'em Up");

  const authorLink = createElement('a', ['author-link'], '@S-Arashu');
  authorLink.href = 'https://github.com/S-Arashu';
  authorLink.target = '_blank';

  const modesContainer = createElement('div', ['modes-container'], '');

  const classicBtn = createElement(
    'button',
    ['mode-btn', 'classic-btn'],
    'Classic Mode'
  );
  classicBtn.addEventListener('click', () => startGame('classic'));

  const randomBtn = createElement(
    'button',
    ['mode-btn', 'random-btn'],
    'Random Mode'
  );
  randomBtn.addEventListener('click', () => startGame('random'));

  const chaoticBtn = createElement(
    'button',
    ['mode-btn', 'chaotic-btn'],
    'Chaotic Mode'
  );
  chaoticBtn.addEventListener('click', () => startGame('chaotic'));

  modesContainer.appendChild(classicBtn);
  modesContainer.appendChild(randomBtn);
  modesContainer.appendChild(chaoticBtn);

  const continueBtn = createElement(
    'button',
    ['continue-btn'],
    'Продолжить игру'
  );

  if (hasSavedGame()) {
    continueBtn.style.display = 'block';
  } else {
    continueBtn.style.display = 'none';
  }

  continueBtn.addEventListener('click', () => continueGame());

  const settingsBtn = createElement('button', ['settings-btn'], 'Настройки');
  settingsBtn.addEventListener('click', () => openSettings());

  const resultsBtn = createElement('button', ['results-btn'], 'Результаты');
  resultsBtn.addEventListener('click', () => openResults());

  appContainer.appendChild(title);
  appContainer.appendChild(authorLink);
  appContainer.appendChild(modesContainer);
  appContainer.appendChild(continueBtn);
  appContainer.appendChild(settingsBtn);
  appContainer.appendChild(resultsBtn);

  return appContainer;
}

function init() {
  loadSettings();
  document.body.innerHTML = '';
  const startScreen = createStartScreen();
  document.body.appendChild(startScreen);
}

window.initStartScreen = init;

function startGame(mode) {
  const game = new Game(mode);
}

function continueGame() {
  console.log('Загрузка сохранённой игры...');

  const savedState = loadGameState();

  if (!savedState) {
    console.log('Не удалось загрузить игру!');
    return;
  }

  const game = new Game(savedState.mode);
  game.loadFromState(savedState);
}

function openSettings() {
  const modal = createElement('div', ['modal'], '');

  const modalContent = createElement('div', ['modal-content'], '');

  const title = createElement('h2', ['modal-title'], 'Настройки');

  const soundSetting = createElement('div', ['setting-item'], '');

  const soundLabel = createElement('label', ['setting-label'], 'Звуки');

  const soundToggle = createElement('input', ['setting-toggle'], '');
  soundToggle.type = 'checkbox';
  soundToggle.checked = audioManager.isEnabled();
  soundToggle.addEventListener('change', () => {
    audioManager.toggleSound();
    saveSettings();
  });

  soundSetting.appendChild(soundLabel);
  soundSetting.appendChild(soundToggle);

  const themeSetting = createElement('div', ['setting-item'], '');

  const themeLabel = createElement(
    'label',
    ['setting-label'],
    '🌙 Тёмная тема'
  );

  const themeToggle = createElement('input', ['setting-toggle'], '');
  themeToggle.type = 'checkbox';
  themeToggle.checked = document.body.classList.contains('dark-theme');
  themeToggle.addEventListener('change', () => {
    toggleTheme();
    saveSettings();
  });

  themeSetting.appendChild(themeLabel);
  themeSetting.appendChild(themeToggle);

  const closeBtn = createElement('button', ['modal-close-btn'], 'Закрыть');
  closeBtn.addEventListener('click', () => {
    document.body.removeChild(modal);
  });

  modalContent.appendChild(title);
  modalContent.appendChild(soundSetting);
  modalContent.appendChild(themeSetting);
  modalContent.appendChild(closeBtn);

  modal.appendChild(modalContent);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      document.body.removeChild(modal);
    }
  });

  document.body.appendChild(modal);
}

function toggleTheme() {
  document.body.classList.toggle('dark-theme');
  const isDark = document.body.classList.contains('dark-theme');
}

function openResults() {
  const modal = createElement('div', ['modal'], '');

  const modalContent = createElement(
    'div',
    ['modal-content', 'results-modal'],
    ''
  );

  const title = createElement('h2', ['modal-title'], 'Лучшие результаты');

  const results = loadGameResults();

  const table = createElement('div', ['results-table'], '');

  if (results.length === 0) {
    const emptyMessage = createElement(
      'p',
      ['empty-results'],
      'Пока нет завершённых игр'
    );
    table.appendChild(emptyMessage);
  } else {
    results.forEach((result, index) => {
      const row = createElement('div', ['result-row'], '');

      const position = createElement(
        'div',
        ['result-position'],
        `#${index + 1}`
      );

      const statusIcon = createElement('span', ['result-status'], '');
      statusIcon.textContent = result.won ? '🏆' : '💔';

      const info = createElement('div', ['result-info'], '');

      const modeName =
        result.mode.charAt(0).toUpperCase() + result.mode.slice(1);
      const minutes = Math.floor(result.time / 60);
      const seconds = result.time % 60;
      const timeStr = `${String(minutes).padStart(2, '0')}:${String(
        seconds
      ).padStart(2, '0')}`;

      info.innerHTML = `
                <strong>${modeName}</strong><br>
                Счёт: ${result.score} | Время: ${timeStr} | Ходов: ${result.moves}
            `;

      row.appendChild(position);
      row.appendChild(statusIcon);
      row.appendChild(info);

      table.appendChild(row);
    });
  }

  const clearBtn = createElement(
    'button',
    ['clear-results-btn'],
    'Очистить результаты'
  );
  clearBtn.addEventListener('click', () => {
    clearGameResults();
    document.body.removeChild(modal);
    openResults();
  });

  const closeBtn = createElement('button', ['modal-close-btn'], 'Закрыть');
  closeBtn.addEventListener('click', () => {
    document.body.removeChild(modal);
  });

  modalContent.appendChild(title);
  modalContent.appendChild(table);
  if (results.length > 0) {
    modalContent.appendChild(clearBtn);
  }
  modalContent.appendChild(closeBtn);

  modal.appendChild(modalContent);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      document.body.removeChild(modal);
    }
  });

  document.body.appendChild(modal);
}

window.openResults = openResults;

document.addEventListener('DOMContentLoaded', init);
