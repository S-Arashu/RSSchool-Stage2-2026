import AppLoader from './appLoader';
import { NewsResponse, SourcesResponse } from '../view/appView';

class AppController extends AppLoader {
  getSources(callback: (data: SourcesResponse) => void): void {
    super.getResp<SourcesResponse>(
      {
        endpoint: 'mocks/sources',
      },
      (data) => {
        console.log('Loaded sources:', data);
        callback(data);
      }
    );
  }

  getNews(e: MouseEvent, callback: (data: NewsResponse) => void): void {
    let target = e.target as HTMLElement | null;
    const newsContainer = e.currentTarget as HTMLElement;

    while (target !== newsContainer) {
      if (target?.classList.contains('source__item')) {
        const sourceId = target.getAttribute('data-source-id');
        if (newsContainer.getAttribute('data-source') !== sourceId) {
          newsContainer.setAttribute('data-source', sourceId ?? '');
          super.getResp<NewsResponse>(
            {
              endpoint: 'everything',
              options: {
                sources: sourceId ?? '',
              },
            },
            (data) => {
              console.log('Loaded news for source:', sourceId, data);
              callback(data);
            }
          );
        }
        return;
      }
      target = target?.parentElement ?? null;
    }
  }

  getDefaultNews(callback: (data: NewsResponse) => void): void {
    super.getResp<NewsResponse>(
      {
        endpoint: 'mocks/everything',
      },
      (data) => {
        console.log('Loaded default news:', data);
        callback(data);
      }
    );
  }
}

export default AppController;
