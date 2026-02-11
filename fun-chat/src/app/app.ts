import { Router } from './router/router';
import { StateManager } from './state/state.manager';
import { WebSocketService } from './api/websocket.service';
import { AppRoute, WSMessageType, type User } from './models/types';
import { LoginPage } from './pages/login/login.page';
import { MainPage } from './pages/main/main.page';
import { AboutPage } from './pages/about/about.page';
import { DOMHelper, LocalStorageHelper } from './utils/helpers';
import { STORAGE_KEYS, UI_MESSAGES } from './utils/constants';

export class App {
  private router: Router;
  private stateManager: StateManager;
  private wsService: WebSocketService;
  private container: HTMLElement;

  private currentPage: LoginPage | MainPage | AboutPage | null = null;
  private connectionNotification: HTMLElement | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    this.router = new Router();
    this.stateManager = new StateManager();
    this.wsService = new WebSocketService();

    (window as unknown as { router: Router }).router = this.router;
  }

  async init(): Promise<void> {
    try {
      await this.wsService.connect();
      this.stateManager.setConnectionStatus(true);
      this.setupConnectionHandlers();
      this.setupRoutes();
      this.checkAuthentication();
      this.router.init();
    } catch (error) {
      console.error('Failed to connect to WebSocket server:', error);
      this.showConnectionError();
    }
  }

  private setupConnectionHandlers(): void {
    const checkConnection = setInterval(() => {
      if (!this.wsService.isConnected()) {
        this.handleConnectionLost();
        clearInterval(checkConnection);
      }
    }, 5000);
  }

  private handleConnectionLost(): void {
    this.stateManager.setConnectionStatus(false);
    this.showConnectionNotification(UI_MESSAGES.CONNECTION_LOST);

    const attemptReconnect = setInterval(async () => {
      try {
        await this.wsService.connect();
        this.stateManager.setConnectionStatus(true);
        this.showConnectionNotification(UI_MESSAGES.CONNECTION_RESTORED);

        setTimeout(() => {
          this.hideConnectionNotification();
        }, 3000);

        clearInterval(attemptReconnect);

        const currentUser = this.stateManager.getCurrentUser();
        if (currentUser) {
          await this.reauthorizeUser(currentUser);
        }
      } catch (error) {
        console.error('Reconnection attempt failed:', error);
      }
    }, 3000);
  }

  private async reauthorizeUser(user: User): Promise<void> {
    const storedPassword = LocalStorageHelper.get<string>(STORAGE_KEYS.AUTH_TOKEN);

    if (storedPassword) {
      this.wsService.send({
        id: null,
        type: WSMessageType.USER_LOGIN,
        payload: {
          user: {
            login: user.login,
            password: storedPassword,
          },
        },
      });
    }
  }

  private showConnectionNotification(message: string): void {
    if (this.connectionNotification) {
      this.connectionNotification.textContent = message;
      return;
    }

    this.connectionNotification = document.createElement('div');
    this.connectionNotification.className = 'connection-notification';
    this.connectionNotification.textContent = message;
    document.body.appendChild(this.connectionNotification);
  }

  private hideConnectionNotification(): void {
    if (this.connectionNotification) {
      this.connectionNotification.remove();
      this.connectionNotification = null;
    }
  }

  private showConnectionError(): void {
    DOMHelper.clearChildren(this.container);

    const errorWrapper = DOMHelper.createElement('div', 'connection-error');
    const title = DOMHelper.createElement('h1', '', 'Connection Error');
    const text = DOMHelper.createElement(
      'p',
      '',
      'Unable to connect to the server. Please make sure the server is running.'
    );
    const retryButton = DOMHelper.createElement('button', '', 'Retry');

    retryButton.addEventListener('click', () => {
      location.reload();
    });

    errorWrapper.append(title, text, retryButton);
    this.container.appendChild(errorWrapper);
  }

  private setupRoutes(): void {
    this.router.register(AppRoute.LOGIN, () => {
      this.navigateToLogin();
    });

    this.router.register(AppRoute.MAIN, () => {
      this.navigateToMain();
    });

    this.router.register(AppRoute.ABOUT, () => {
      this.navigateToAbout();
    });

    this.router.setNotFoundHandler(() => {
      this.router.navigate(AppRoute.LOGIN);
    });
  }

  private checkAuthentication(): void {
    const currentUser = this.stateManager.getCurrentUser();
    const currentPath = this.router.getCurrentPath();

    if (currentUser && currentPath === AppRoute.LOGIN) {
      this.router.navigate(AppRoute.MAIN);
    } else if (!currentUser && currentPath === AppRoute.MAIN) {
      this.router.navigate(AppRoute.LOGIN);
    }
  }

  private navigateToLogin(): void {
    const currentUser = this.stateManager.getCurrentUser();

    if (currentUser) {
      this.router.navigate(AppRoute.MAIN);
      return;
    }

    this.cleanupCurrentPage();

    this.currentPage = new LoginPage(this.container, this.wsService, this.stateManager, () => {
      this.router.navigate(AppRoute.MAIN);
    });

    this.currentPage.render();
  }

  private navigateToMain(): void {
    const currentUser = this.stateManager.getCurrentUser();

    if (!currentUser) {
      this.router.navigate(AppRoute.LOGIN);
      return;
    }

    this.cleanupCurrentPage();

    this.currentPage = new MainPage(
      this.container,
      this.stateManager,
      this.wsService,
      currentUser,
      () => {
        this.handleLogout();
      }
    );

    this.currentPage.render();
  }

  private navigateToAbout(): void {
    this.cleanupCurrentPage();

    this.currentPage = new AboutPage(this.container);
    this.currentPage.render();
  }

  private handleLogout(): void {
    this.stateManager.clearState();
    LocalStorageHelper.remove(STORAGE_KEYS.CURRENT_USER);
    LocalStorageHelper.remove(STORAGE_KEYS.AUTH_TOKEN);
    this.router.navigate(AppRoute.LOGIN);
  }

  private cleanupCurrentPage(): void {
    if (this.currentPage && 'destroy' in this.currentPage) {
      this.currentPage.destroy();
    }
    this.currentPage = null;
  }
}
