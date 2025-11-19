import { createElement } from './createElement.mjs';

function init() {
  console.log('Приложение запущено!');

  const appContainer = createElement('div', ['app-container'], '');

  const title = createElement('h1', ['game-title'], "Pair 'em Up");

  const authorLink = createElement('a', ['author-link'], '@S-Arashu');
  authorLink.href = 'https://github.com/S-Arashu';
  authorLink.target = '_blank';

  appContainer.appendChild(title);
  appContainer.appendChild(authorLink);

  document.body.appendChild(appContainer);
}

document.addEventListener('DOMContentLoaded', init);
