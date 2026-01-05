import { GameModel } from '../models/GameModel';
import { UserModel } from '../models/UserModel';
import { DataService } from '../services/DataService';
import { GameView } from '../views/GameView';
import { LoginView } from '../views/LoginView';
import { MainView } from '../views/MainView';
import { StartView } from '../views/StartView';

export class AppController {
  private readonly userModel: UserModel;

  private readonly dataService: DataService;

  private gameModel: GameModel | null = null;

  private readonly appContainer: HTMLElement;

  private loginView: LoginView | null = null;

  private startView: StartView | null = null;

  private mainView: MainView | null = null;

  private gameView: GameView | null = null;

  constructor(appContainer: HTMLElement) {
    this.appContainer = appContainer;
    this.userModel = new UserModel();
    this.dataService = new DataService();
  }

  public init(): void {
    if (this.userModel.isLoggedIn()) {
      this.showStartScreen();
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
    this.showStartScreen();
  }

  private showStartScreen(): void {
    this.destroyAllViews();

    this.startView = new StartView(this.appContainer);
    this.startView.setUserName(this.userModel.getFullName());
    this.startView.onStart(() => {
      this.handleStart();
    });
    this.startView.onLogout(() => {
      this.handleLogout();
    });
    this.startView.render();
  }

  private handleStart(): void {
    this.showGameScreen();
  }

  private async showGameScreen(): Promise<void> {
    this.destroyAllViews();

    if (await this.dataService.loadLevel(1)) {
      const levelData = await this.dataService.loadLevel(1);

      if (levelData.rounds.length > 0) {
        const round = levelData.rounds[0];
        if (round) this.gameModel = new GameModel(round);
        this.gameModel = new GameModel(levelData.rounds[0]!);
      } else {
        throw new Error('No rounds available');
      }

      this.gameView = new GameView(this.appContainer);
      this.gameView.setUserName(this.userModel.getFullName());
      this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
      this.gameView.onLogout(() => {
        this.handleLogout();
      });
      this.gameView.onWordClick((word: string, isFromResult: boolean) => {
        this.handleWordClick(word, isFromResult);
      });
      this.gameView.onContinue(() => {
        this.handleContinue();
      });
      this.gameView.render();
    } else {
      this.showMainScreen();
    }
  }

  private handleWordClick(word: string, isFromResult: boolean): void {
    if (!this.gameModel || !this.gameView) return;

    if (isFromResult) {
      this.gameModel.moveWordToSource(word);
    } else {
      this.gameModel.moveWordToResult(word);
    }

    const isCorrect = this.gameModel.checkSentence();

    this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
    this.gameView.setShowContinueButton(isCorrect);
    this.gameView.render();
  }

  private handleContinue(): void {
    if (!this.gameModel || !this.gameView) return;

    const hasNext = this.gameModel.nextSentence();

    if (hasNext) {
      this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
      this.gameView.setShowContinueButton(false);
      this.gameView.render();
    } else {
      this.showMainScreen();
    }
  }

  private destroyAllViews(): void {
    if (this.loginView) {
      this.loginView.destroy();
      this.loginView = null;
    }
    if (this.startView) {
      this.startView.destroy();
      this.startView = null;
    }
    if (this.mainView) {
      this.mainView.destroy();
      this.mainView = null;
    }
    if (this.gameView) {
      this.gameView.destroy();
      this.gameView = null;
    }
  }
}
