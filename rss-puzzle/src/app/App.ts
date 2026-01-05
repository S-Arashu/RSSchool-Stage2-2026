import { AppController } from '../controllers/AppController';

export class App {
  private readonly appContainer: HTMLElement;

  private controller: AppController | null = null;

  constructor() {
    const container = document.querySelector<HTMLElement>('#app');

    if (!container) {
      throw new Error('App container not found');
    }

    this.appContainer = container;
  }

  public start(): void {
    this.controller = new AppController(this.appContainer);
    this.controller.init();
  }
}
