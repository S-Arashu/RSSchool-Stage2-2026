import { BaseView } from './BaseView';
import { createElement } from '../utils/createElement';

export class WinnersView extends BaseView {
  render(): HTMLElement {
    this.container = createElement('div', { className: 'winners-page' });

    const title = createElement('h1', {
      textContent: 'Winners',
      className: 'page-title',
    });

    this.container.append(title);

    return this.container;
  }
}
