import { GarageView } from '../views/GarageView';
import { router } from '../router/Router';

export class GarageController {
  private view: GarageView | null = null;

  init(): void {
    this.view = new GarageView();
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
