import { createElement } from '../../utils/createElement';

export class Pagination {
  private element: HTMLElement;
  private currentPage: number;
  private totalPages: number;
  private onPageChange?: (page: number) => void;

  constructor(
    currentPage: number,
    totalPages: number,
    callbacks: {
      onPageChange?: (page: number) => void;
    } = {}
  ) {
    this.currentPage = currentPage;
    this.totalPages = totalPages;
    this.onPageChange = callbacks.onPageChange;
    this.element = this.render();
  }

  private render(): HTMLElement {
    const container = createElement('div', { className: 'pagination' });

    const prevBtn = createElement('button', {
      textContent: 'Previous',
      className: 'pagination-btn prev-btn',
    }) as HTMLButtonElement;

    const pageInfo = createElement('span', {
      textContent: `Page ${this.currentPage} of ${this.totalPages}`,
      className: 'page-info',
    });

    const nextBtn = createElement('button', {
      textContent: 'Next',
      className: 'pagination-btn next-btn',
    }) as HTMLButtonElement;

    if (this.currentPage === 1) {
      prevBtn.setAttribute('disabled', 'true');
    }

    if (this.currentPage === this.totalPages || this.totalPages === 0) {
      nextBtn.setAttribute('disabled', 'true');
    }

    prevBtn.addEventListener('click', () => {
      if (this.onPageChange && this.currentPage > 1) {
        this.onPageChange(this.currentPage - 1);
      }
    });

    nextBtn.addEventListener('click', () => {
      if (this.onPageChange && this.currentPage < this.totalPages) {
        this.onPageChange(this.currentPage + 1);
      }
    });

    container.append(prevBtn, pageInfo, nextBtn);

    return container;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
