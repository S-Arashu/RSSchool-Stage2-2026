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

    const description = DOMHelper.createElement('div', 'about-description');
    description.innerHTML = `
      <p>Fun Chat is a real-time messaging application built with modern web technologies.</p>
      <p>This project demonstrates:</p>
      <ul>
        <li>WebSocket protocol for real-time communication</li>
        <li>Single Page Application (SPA) architecture</li>
        <li>TypeScript for type-safe development</li>
        <li>Modular code organization</li>
      </ul>
    `;

    const author = DOMHelper.createElement('div', 'about-author');
    author.innerHTML = `
      <h2>Author</h2>
      <p>Created as part of the Rolling Scopes School Stage 2 curriculum.</p>
      <p>
        <a href="https://github.com/S-Arashu" target="_blank">
          GitHub Profile
        </a>
      </p>
    `;

    const year = DOMHelper.createElement('div', 'about-year');
    year.textContent = `© ${new Date().getFullYear()}`;

    content.append(title, description, author, year);
    return content;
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
