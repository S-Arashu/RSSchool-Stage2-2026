import { DOMHelper } from '../../utils/helpers';
import './footer.styles.css';

export class FooterComponent {
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const footer = DOMHelper.createElement('footer', 'chat-footer');

    const schoolInfo = this.createSchoolInfo();
    const authorInfo = this.createAuthorInfo();
    const year = this.createYear();

    footer.append(schoolInfo, authorInfo, year);
    this.container.appendChild(footer);
  }

  private createSchoolInfo(): HTMLElement {
    const info = DOMHelper.createElement('div', 'footer-school');

    const logo = DOMHelper.createElement('img', 'school-logo');
    logo.setAttribute('src', 'https://rs.school/_next/static/media/rss-logo.c19ce1b4.svg');
    logo.setAttribute('alt', 'RS School Logo');
    logo.setAttribute('width', '100');
    logo.setAttribute('height', '32');

    const name = DOMHelper.createElement('span', 'school-name', 'Rolling Scopes School');

    info.append(logo, name);
    return info;
  }

  private createAuthorInfo(): HTMLElement {
    const info = DOMHelper.createElement('div', 'footer-author');

    const authorName = DOMHelper.createElement('span', 'author-name', 'Anastasiya Yelfimova');

    const githubLink = DOMHelper.createElement('a', 'github-link', 'GitHub');
    githubLink.setAttribute('href', 'https://github.com/S-Arashu');
    githubLink.setAttribute('target', '_blank');

    info.append(authorName, githubLink);
    return info;
  }

  private createYear(): HTMLElement {
    const currentYear = new Date().getFullYear();
    return DOMHelper.createElement('div', 'footer-year', `© ${currentYear}`);
  }

  // destroy(): void {
  // }
}
