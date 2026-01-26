import { BaseView } from './BaseView';
import { createElement } from '../utils/createElement';

export class GarageView extends BaseView {
  render(): HTMLElement {
    this.container = createElement('div', { className: 'garage-page' });

    const title = createElement('h1', {
      textContent: 'Garage',
      className: 'page-title',
    });

    this.container.append(title);

    return this.container;
  }
}
