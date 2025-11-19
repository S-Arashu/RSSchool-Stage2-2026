import { createElement } from './createElement.mjs';

function init() {
  console.log('Приложение запущено!');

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

  const randomBtn = createElement(
    'button',
    ['mode-btn', 'random-btn'],
    'Random Mode'
  );

  const chaoticBtn = createElement(
    'button',
    ['mode-btn', 'chaotic-btn'],
    'Chaotic Mode'
  );

  modesContainer.appendChild(classicBtn);
  modesContainer.appendChild(randomBtn);
  modesContainer.appendChild(chaoticBtn);

  appContainer.appendChild(title);
  appContainer.appendChild(authorLink);
  appContainer.appendChild(modesContainer);

  document.body.appendChild(appContainer);
}

document.addEventListener('DOMContentLoaded', init);
