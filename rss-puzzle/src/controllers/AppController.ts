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

    try {
      const levelData = await this.dataService.loadLevel(1);

      if (!levelData.rounds || levelData.rounds.length === 0) {
        throw new Error('No rounds available');
      }
      this.gameModel = new GameModel(levelData.rounds[0]!);

      this.gameView = new GameView(this.appContainer);
      this.gameView.setUserName(this.userModel.getFullName());

      const currentSentence = this.gameModel.getCurrentSentence();
      if (currentSentence) {
        this.gameView.setTranslation(currentSentence.textExampleTranslate);
        const audioUrl = DataService.getAudioUrl(currentSentence.audioExample);
        this.gameView.setAudioUrl(audioUrl);
      }

      const backgroundImageUrl = this.gameModel.getBackgroundImageUrl();
      if (backgroundImageUrl) {
        this.gameView.setBackgroundImage(backgroundImageUrl);
      }

      this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());

      this.gameView.setCompletedSentences([]);

      this.gameView.onLogout(() => {
        this.handleLogout();
      });
      this.gameView.onWordClick((word: string, isFromResult: boolean) => {
        this.handleWordClick(word, isFromResult);
      });
      this.gameView.onContinue(() => {
        this.handleContinue();
      });
      this.gameView.onCheck(() => {
        this.handleCheck();
      });
      this.gameView.onAutoComplete(() => {
        this.handleAutoComplete();
      });
      this.gameView.render();
    } catch (error) {
      this.showMainScreen();
      throw new Error(`Failed to load game data: ${error}`);
    }
  }

  private handleWordClick(word: string, isFromResult: boolean): void {
    if (!this.gameModel || !this.gameView) return;

    if (isFromResult) {
      this.gameModel.moveWordToSource(word);
    } else {
      this.gameModel.moveWordToResult(word);
    }

    this.gameView.resetCheck();

    this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
    this.gameView.setShowContinueButton(false);
    this.gameView.render();
  }

  private handleCheck(): void {
    if (!this.gameModel || !this.gameView) return;

    const positions = this.gameModel.checkWordPositions();
    const isCorrect = this.gameModel.checkSentence();

    this.gameView.setWordPositions(positions);

    if (isCorrect) {
      this.gameModel.saveCompletedSentence(true);

      if (this.gameModel.isLastSentence()) {
        this.gameView.setShowContinueButton(true);
        this.gameView.setRoundComplete(true);
      } else {
        this.gameView.setShowContinueButton(true);
        this.gameView.setRoundComplete(false);
      }
    }

    this.gameView.render();
  }

  private handleContinue(): void {
    if (!this.gameModel || !this.gameView) return;

    if (this.gameModel.isRoundComplete()) {
      this.showMainScreen();
      return;
    }

    const hasNext = this.gameModel.nextSentence();

    if (hasNext) {
      this.gameView.resetCheck();

      const currentSentence = this.gameModel.getCurrentSentence();
      if (currentSentence) {
        this.gameView.setTranslation(currentSentence.textExampleTranslate);
        const audioUrl = DataService.getAudioUrl(currentSentence.audioExample);
        this.gameView.setAudioUrl(audioUrl);
      }

      this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
      this.gameView.setShowContinueButton(false);

      this.gameView.setCompletedSentences(this.gameModel.getCompletedSentences());

      this.gameView.render();
    } else {
      this.showMainScreen();
    }
  }

  private handleAutoComplete(): void {
    if (!this.gameModel || !this.gameView) return;

    this.gameModel.autoComplete();

    this.gameModel.saveCompletedSentence(false);

    this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());

    if (this.gameModel.isLastSentence()) {
      this.gameView.setShowContinueButton(true);
      this.gameView.setRoundComplete(true);
    } else {
      this.gameView.setShowContinueButton(true);
      this.gameView.setRoundComplete(false);
    }

    this.gameView.render();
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
