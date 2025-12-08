import AppLoader from './appLoader';
import type { NewsResponse, SourcesResponse } from '../view/appView.ts';

class AppController extends AppLoader {
  public getSources(callback: (data: SourcesResponse) => void): void {
    super.getResp<SourcesResponse>(
      {
        endpoint: 'sources',
      },
      callback
    );
  }

  public getNews(e: MouseEvent, callback: (data: NewsResponse) => void): void {
    let target = e.target as HTMLElement | null;
    const newsContainer = e.currentTarget as HTMLElement;

    while (target !== newsContainer) {
      if (target?.classList.contains('source__item')) {
        const sourceId: string | null = target.getAttribute('data-source-id');
        const currentSource: string | null =
          newsContainer.getAttribute('data-source');

        if (currentSource !== sourceId && sourceId !== null) {
          newsContainer.setAttribute('data-source', sourceId);
          super.getResp<NewsResponse>(
            {
              endpoint: 'everything',
              options: {
                sources: sourceId,
              },
            },
            callback
          );
        }
        return;
      }
      target = target?.parentElement ?? null;
    }
  }
}

export default AppController;
