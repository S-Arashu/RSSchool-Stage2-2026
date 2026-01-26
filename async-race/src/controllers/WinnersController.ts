import { WinnersView } from '../views/WinnersView';
import { router } from '../router/Router';

export class WinnersController {
  private view: WinnersView | null = null;

  init(): void {
    this.view = new WinnersView();
    const appContainer = router.getAppContainer();
    appContainer.append(this.view.render());
  }

  destroy(): void {
    if (this.view) {
      this.view.remove();
      this.view = null;
    }
  }
}
