import { AppRoute } from '../models/types';

type RouteHandler = () => void;

export class Router {
  private routes: Map<string, RouteHandler> = new Map();
  private notFoundHandler: RouteHandler | null = null;

  constructor() {
    window.addEventListener('popstate', () => {
      this.handleRoute();
    });
  }

  register(path: string, handler: RouteHandler): void {
    this.routes.set(path, handler);
  }

  setNotFoundHandler(handler: RouteHandler): void {
    this.notFoundHandler = handler;
  }

  navigate(path: string): void {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }

  private handleRoute(): void {
    const path = window.location.pathname;
    const handler = this.routes.get(path);

    if (handler) {
      handler();
    } else if (this.notFoundHandler) {
      this.notFoundHandler();
    } else {
      this.navigate(AppRoute.LOGIN);
    }
  }

  init(): void {
    this.handleRoute();
  }

  getCurrentPath(): string {
    return window.location.pathname;
  }
}
