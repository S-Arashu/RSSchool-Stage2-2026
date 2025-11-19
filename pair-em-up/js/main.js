import { createElement } from './createElement.mjs';

function init() {
  console.log('Приложение запущено!');

  const appContainer = createElement('div', ['app-container'], '');

  const title = createElement('h1', ['game-title'], "Pair 'em Up");

  appContainer.appendChild(title);

  document.body.appendChild(appContainer);
}

document.addEventListener('DOMContentLoaded', init);
