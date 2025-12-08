import News from './news/news';
import Sources from './sources/sources';

export interface Article {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  language: string;
  country: string;
}

export interface NewsSource {
  id: string | null;
  name: string;
}

export interface NewsArticle {
  source: NewsSource;
  author: string | null;
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

export interface SourcesResponse {
  status: string;
  sources: Article[];
}

export class AppView {
  private news: News;
  private sources: Sources;

  constructor() {
    this.news = new News();
    this.sources = new Sources();
  }

  public drawNews(data?: NewsResponse): void {
    const values: NewsArticle[] = data?.articles ?? [];
    this.news.draw(values);
  }

  public drawSources(data?: SourcesResponse): void {
    const values: Article[] = data?.sources ?? [];
    this.sources.draw(values);
  }
}

export default AppView;
