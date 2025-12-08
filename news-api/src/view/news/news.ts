import './news.css';
import type { NewsArticle } from '../appView';

class News {
  public draw(data: NewsArticle[]): void {
    const news: NewsArticle[] =
      data.length >= 10
        ? data.filter((_item: NewsArticle, idx: number) => idx < 10)
        : data;

    const fragment: DocumentFragment = document.createDocumentFragment();
    const newsItemTemp: HTMLTemplateElement | null =
      document.querySelector<HTMLTemplateElement>('#newsItemTemp');

    if (!newsItemTemp) return;

    news.forEach((item: NewsArticle, idx: number): void => {
      const newsClone: DocumentFragment = newsItemTemp.content.cloneNode(
        true
      ) as DocumentFragment;

      const newsItemElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__item');
      if (newsItemElement && idx % 2 !== 0) {
        newsItemElement.classList.add('alt');
      }

      const photoElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__meta-photo');
      if (photoElement) {
        photoElement.style.backgroundImage = `url(${
          item.urlToImage ?? 'img/news_placeholder.jpg'
        })`;
      }

      const authorElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__meta-author');
      if (authorElement) {
        authorElement.textContent = item.author ?? item.source.name;
      }

      const dateElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__meta-date');
      if (dateElement) {
        dateElement.textContent = item.publishedAt
          .slice(0, 10)
          .split('-')
          .reverse()
          .join('-');
      }

      const titleElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__description-title');
      if (titleElement) {
        titleElement.textContent = item.title;
      }

      const sourceElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__description-source');
      if (sourceElement) {
        sourceElement.textContent = item.source.name;
      }

      const contentElement: HTMLElement | null =
        newsClone.querySelector<HTMLElement>('.news__description-content');
      if (contentElement) {
        contentElement.textContent = item.description;
      }

      const readMoreLink: HTMLAnchorElement | null =
        newsClone.querySelector<HTMLAnchorElement>('.news__read-more a');
      if (readMoreLink) {
        readMoreLink.href = item.url;
      }

      fragment.appendChild(newsClone);
    });

    const newsContainer: HTMLElement | null =
      document.querySelector<HTMLElement>('.news');
    if (newsContainer) {
      newsContainer.innerHTML = '';
      newsContainer.appendChild(fragment);
    }
  }
}

export default News;
