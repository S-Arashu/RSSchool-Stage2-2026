import AppController from './controller/controller';
import { AppView, NewsResponse, SourcesResponse } from './view/appView';

class App {
  private controller: AppController;
  private view: AppView;

  constructor() {
    this.controller = new AppController();
    this.view = new AppView();
  }

  start(): void {
    const sourcesElement = document.querySelector<HTMLElement>('.sources');
    if (sourcesElement) {
      sourcesElement.addEventListener('click', (e: MouseEvent) => {
        this.controller.getNews(e, (data: NewsResponse) => {
          this.view.drawNews(data);
        });
      });
    }

    this.controller.getSources((data: SourcesResponse) => {
      this.view.drawSources(data);
      this.controller.getDefaultNews((data: NewsResponse) => {
        this.view.drawNews(data);
      });
    });
  }
}

export default App;
