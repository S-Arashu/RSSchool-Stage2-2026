export abstract class BaseView {
  protected container: HTMLElement;

  constructor(parentElement: HTMLElement, containerClass: string) {
    this.container = document.createElement('div');
    this.container.className = containerClass;
    parentElement.appendChild(this.container);
  }

  public abstract render(): void;

  protected clear(): void {
    this.container.innerHTML = '';
  }

  public destroy(): void {
    this.container.remove();
  }

  public show(): void {
    this.container.classList.remove('hidden');
  }

  public hide(): void {
    this.container.classList.add('hidden');
  }
}
