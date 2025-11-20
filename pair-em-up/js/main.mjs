import { createElement } from './createElement.mjs';
import { Game } from './game.mjs';
import { hasSavedGame } from './storage.mjs';
import { loadGameState } from './storage.mjs';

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

  appContainer.appendChild(title);
  appContainer.appendChild(authorLink);
  appContainer.appendChild(modesContainer);
  appContainer.appendChild(continueBtn);

  return appContainer;
}

function init() {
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

document.addEventListener('DOMContentLoaded', init);
