import { UserModel } from '../models/UserModel';
import { LoginView } from '../views/LoginView';
import { MainView } from '../views/MainView';

export class AppController {
  private readonly userModel: UserModel;

  private readonly appContainer: HTMLElement;

  private loginView: LoginView | null = null;

  private mainView: MainView | null = null;

  constructor(appContainer: HTMLElement) {
    this.appContainer = appContainer;
    this.userModel = new UserModel();
  }

  public init(): void {
    if (this.userModel.isLoggedIn()) {
      this.showMainScreen();
    } else {
      this.showLoginScreen();
    }
  }

  private showLoginScreen(): void {
    this.destroyAllViews();

    this.loginView = new LoginView(this.appContainer);
    this.loginView.onLogin((firstName: string, lastName: string) => {
      this.handleLogin(firstName, lastName);
    });
    this.loginView.render();
  }

  private showMainScreen(): void {
    this.destroyAllViews();

    this.mainView = new MainView(this.appContainer);
    this.mainView.setUserName(this.userModel.getFullName());
    this.mainView.onLogout(() => {
      this.handleLogout();
    });
    this.mainView.render();
  }

  private handleLogout(): void {
    this.userModel.logout();
    this.showLoginScreen();
  }

  private handleLogin(firstName: string, lastName: string): void {
    this.userModel.login(firstName, lastName);
    this.showMainScreen();
  }

  private destroyAllViews(): void {
    if (this.loginView) {
      this.loginView.destroy();
      this.loginView = null;
    }
    if (this.mainView) {
      this.mainView.destroy();
      this.mainView = null;
    }
  }
}
