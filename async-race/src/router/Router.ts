import { createElement } from '../utils/createElement';

type Route = {
  path: string;
  controller: {
    init: () => void;
    destroy: () => void;
  };
};

class Router {
  private routes: Map<string, Route['controller']> = new Map();
  private currentController: Route['controller'] | null = null;
  private appContainer: HTMLElement;
  private navContainer: HTMLElement;

  constructor() {
    this.appContainer = createElement('div', { attributes: { id: 'app' } });
    this.navContainer = createElement('nav', { className: 'navigation' });

    document.body.append(this.appContainer);
    this.appContainer.append(this.navContainer);

    window.addEventListener('popstate', () => this.handleRoute());
  }

  addRoute(path: string, controller: Route['controller']): void {
    this.routes.set(path, controller);
  }

  navigate(path: string): void {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }

  private handleRoute(): void {
    const path = window.location.pathname;
    const controller = this.routes.get(path) || this.routes.get('/garage');

    if (this.currentController) {
      this.currentController.destroy();
    }

    if (controller) {
      this.currentController = controller;
      controller.init();
    }
  }

  init(): void {
    this.createNavigation();
    this.handleRoute();
  }

  private createNavigation(): void {
    const garageBtn = createElement('button', {
      textContent: 'Garage',
      className: 'nav-btn',
    });

    const winnersBtn = createElement('button', {
      textContent: 'Winners',
      className: 'nav-btn',
    });

    garageBtn.addEventListener('click', () => this.navigate('/garage'));
    winnersBtn.addEventListener('click', () => this.navigate('/winners'));

    this.navContainer.append(garageBtn, winnersBtn);
  }

  getAppContainer(): HTMLElement {
    return this.appContainer;
  }
}

export const router = new Router();
