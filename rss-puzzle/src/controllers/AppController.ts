import { GameModel } from '../models/GameModel';
import { UserModel } from '../models/UserModel';
import { DataService } from '../services/DataService';
import { ProgressService } from '../services/ProgressService';
import { GameView } from '../views/GameView';
import { LevelSelectionView } from '../views/LevelSelectionView';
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

  private levelSelectionView: LevelSelectionView | null = null;

  private mainView: MainView | null = null;

  private gameView: GameView | null = null;

  private currentLevel = 1;

  private currentRound = 0;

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

  // private showMainScreen(): void {
  // this.destroyAllViews();
  // this.mainView = new MainView(this.appContainer);
  // this.mainView.setUserName(this.userModel.getFullName());
  // this.mainView.onLogout(() => {
  // this.handleLogout();
  // });
  // this.mainView.render();
  // }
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
    this.showLevelSelectionScreen();
  }

  private async showGameScreen(): Promise<void> {
    this.destroyAllViews();

    try {
      const levelData = await this.dataService.loadLevel(this.currentLevel);

      if (!levelData.rounds || levelData.rounds.length === 0) {
        throw new Error('No rounds available');
      }

      const selectedRound = levelData.rounds[this.currentRound];
      if (!selectedRound) {
        throw new Error(`Round ${this.currentRound} not found in level ${this.currentLevel}`);
      }

      this.gameModel = new GameModel(selectedRound);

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

      // НОВОЕ: передаём информацию об изображении
      const imageInfo = this.gameModel.getImageInfo();
      if (imageInfo) {
        this.gameView.setImageInfo(imageInfo);
      }

      this.gameView.setWords(this.gameModel.getSourceWords(), this.gameModel.getResultWords());
      this.gameView.setCompletedSentences([]);

      // НОВОЕ: сбрасываем флаг полной картины при старте раунда
      this.gameView.setShowFullImage(false);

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
      this.gameView.onReturnToLevelSelection(() => {
        this.showLevelSelectionScreen();
      });
      this.gameView.render();
    } catch (error) {
      this.showLevelSelectionScreen();
      throw new Error(`Error in showGameScreen: ${error}`);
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
      this.gameView.setShowFullImage(true);
      const imageInfo = this.gameModel.getImageInfo();
      if (imageInfo) {
        this.gameView.setImageInfo(imageInfo);
      }
      this.gameView.render();

      ProgressService.saveRoundCompletion(this.currentLevel, this.currentRound);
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
      this.showLevelSelectionScreen();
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

  private async showLevelSelectionScreen(): Promise<void> {
    this.destroyAllViews();
    this.levelSelectionView = new LevelSelectionView(this.appContainer);
    this.levelSelectionView.setUserName(this.userModel.getFullName());
    try {
      const levels = 6;
      const levelPromises = Array.from({ length: levels }, (_, index) =>
        this.dataService.loadLevel(index + 1)
      );
      const levelDataArray = await Promise.all(levelPromises);
      const roundsPerLevel = levelDataArray.map((levelData) => levelData.rounds?.length || 0);
      const nextRound = ProgressService.getNextRound(roundsPerLevel);
      if (nextRound) {
        this.levelSelectionView.setSelectedLevelAndRound(nextRound.level, nextRound.round);
      }
      this.levelSelectionView.setRoundsPerLevel(roundsPerLevel);
      this.levelSelectionView.setCallbacks({
        onLevelSelect: (level: number, round: number) => {
          this.handleLevelSelect(level, round);
        },
        onLogout: () => {
          this.handleLogout();
        },
      });
      this.levelSelectionView.render();
    } catch (error) {
      this.showStartScreen();
      throw new Error(`Failed to load level data: ${error}`);
    }
  }

  private handleLevelSelect(level: number, round: number): void {
    this.currentLevel = level;
    this.currentRound = round;
    this.showGameScreen();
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
    if (this.levelSelectionView) {
      this.levelSelectionView.destroy();
      this.levelSelectionView = null;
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
