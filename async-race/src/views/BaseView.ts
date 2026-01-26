import { createElement } from '../utils/createElement';

export abstract class BaseView {
  protected container: HTMLElement;

  constructor() {
    this.container = createElement('div');
  }

  abstract render(): HTMLElement;

  getElement(): HTMLElement {
    return this.container;
  }

  remove(): void {
    this.container.remove();
  }

  show(): void {
    this.container.style.display = 'block';
  }

  hide(): void {
    this.container.style.display = 'none';
  }
}
