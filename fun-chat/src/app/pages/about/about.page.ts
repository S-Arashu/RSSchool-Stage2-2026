import { AppRoute } from '../../models/types';
import { DOMHelper } from '../../utils/helpers';
import './about.styles.css';

export class AboutPage {
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const wrapper = DOMHelper.createElement('div', 'about-page');

    const content = this.createContent();
    const navigation = this.createNavigation();

    wrapper.append(content, navigation);
    this.container.appendChild(wrapper);

    this.setupEventListeners();
  }

  private createContent(): HTMLElement {
    const content = DOMHelper.createElement('div', 'about-content');

    const title = DOMHelper.createElement('h1', 'about-title', 'About Fun Chat');

    const description = this.createDescription();
    const author = this.createAuthorSection();
    const year = DOMHelper.createElement('div', 'about-year');
    year.textContent = `© ${new Date().getFullYear()}`;

    content.append(title, description, author, year);
    return content;
  }

  private createDescription(): HTMLElement {
    const description = DOMHelper.createElement('div', 'about-description');

    const intro = DOMHelper.createElement(
      'p',
      '',
      'Fun Chat is a real-time messaging application built with modern web technologies.'
    );

    const demoTitle = DOMHelper.createElement('p', '', 'This project demonstrates:');

    const list = DOMHelper.createElement('ul');

    const features = [
      'WebSocket protocol for real-time communication',
      'Single Page Application (SPA) architecture',
      'TypeScript for type-safe development',
      'Modular code organization',
    ];

    features.forEach((featureText) => {
      const listItem = DOMHelper.createElement('li', '', featureText);
      list.appendChild(listItem);
    });

    description.append(intro, demoTitle, list);
    return description;
  }

  private createAuthorSection(): HTMLElement {
    const author = DOMHelper.createElement('div', 'about-author');

    const heading = DOMHelper.createElement('h2', '', 'Anastasiya Yelfimova');

    const createdText = DOMHelper.createElement(
      'p',
      '',
      'Created as part of the Rolling Scopes School Stage 2 curriculum.'
    );

    const linkParagraph = DOMHelper.createElement('p');
    const githubLink = DOMHelper.createElement('a', '', 'GitHub Profile');
    githubLink.setAttribute('href', 'https://github.com/S-Arashu');
    githubLink.setAttribute('target', '_blank');
    linkParagraph.appendChild(githubLink);

    author.append(heading, createdText, linkParagraph);
    return author;
  }

  private createNavigation(): HTMLElement {
    const nav = DOMHelper.createElement('nav', 'about-navigation');

    const loginLink = DOMHelper.createElement('a', 'nav-link', 'Go to Login');
    loginLink.setAttribute('href', AppRoute.LOGIN);
    loginLink.setAttribute('data-route', AppRoute.LOGIN);

    nav.appendChild(loginLink);
    return nav;
  }

  private setupEventListeners(): void {
    const links = this.container.querySelectorAll('[data-route]');

    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const route = (event.currentTarget as HTMLElement).getAttribute('data-route');
        if (route) {
          const router = (window as unknown as { router: { navigate: (path: string) => void } })
            .router;
          router.navigate(route);
        }
      });
    });
  }

  // destroy(): void {
  // }
}
