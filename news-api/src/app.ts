import AppController from './controller/controller';
import {
  AppView,
  type NewsResponse,
  type SourcesResponse,
} from './view/appView';

class App {
  private controller: AppController;
  private view: AppView;

  constructor() {
    this.controller = new AppController();
    this.view = new AppView();
  }

  public start(): void {
    const sourcesElement = document.querySelector<HTMLElement>('.sources');
    if (sourcesElement) {
      sourcesElement.addEventListener('click', (e: MouseEvent): void => {
        this.controller.getNews(e, (data: NewsResponse): void => {
          this.view.drawNews(data);
        });
      });
    }

    this.controller.getSources((data: SourcesResponse): void => {
      this.view.drawSources(data);
    });
  }
}

export default App;
