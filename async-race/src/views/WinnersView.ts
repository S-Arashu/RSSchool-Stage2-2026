import { BaseView } from './BaseView';
import { createElement } from '../utils/createElement';
import { WinnerRow } from './components/WinnerRow';
import { Pagination } from './components/Pagination';
import type { CarWithWinner, SortField, SortOrder } from '../types';
import { WINNERS_PER_PAGE } from '../utils/constants';

export class WinnersView extends BaseView {
  private tableBody: HTMLElement;
  private paginationContainer: HTMLElement;
  private totalWinnersSpan: HTMLElement;
  private pageNumberSpan: HTMLElement;

  private onPageChange?: (page: number) => void;
  private onSort?: (field: SortField, order: SortOrder) => void;
  private onDelete?: (id: number) => void;

  private currentSortField: SortField = 'id';
  private currentSortOrder: SortOrder = 'ASC';

  constructor() {
    super();
    this.tableBody = createElement('tbody');
    this.paginationContainer = createElement('div', { className: 'pagination-wrapper' });
    this.totalWinnersSpan = createElement('span', { textContent: '0' });
    this.pageNumberSpan = createElement('span', { textContent: '1' });
  }

  setCallbacks(callbacks: {
    onPageChange?: (page: number) => void;
    onSort?: (field: SortField, order: SortOrder) => void;
    onDelete?: (id: number) => void;
  }): void {
    this.onPageChange = callbacks.onPageChange;
    this.onSort = callbacks.onSort;
    this.onDelete = callbacks.onDelete;
  }

  render(): HTMLElement {
    this.container = createElement('div', { className: 'winners-page' });

    const header = this.createHeader();
    const table = this.createTable();

    this.container.append(header, table, this.paginationContainer);

    return this.container;
  }

  private createHeader(): HTMLElement {
    const header = createElement('div', { className: 'winners-header' });

    const title = createElement('h1', {
      textContent: 'Winners (',
      className: 'page-title',
    });

    title.append(this.totalWinnersSpan, document.createTextNode(')'));

    const pageInfo = createElement('h2', {
      textContent: 'Page #',
      className: 'page-subtitle',
    });

    pageInfo.append(this.pageNumberSpan);

    header.append(title, pageInfo);

    return header;
  }

  private createTable(): HTMLElement {
    const tableWrapper = createElement('div', { className: 'table-wrapper' });
    const table = createElement('table', { className: 'winners-table' });

    const thead = createElement('thead');
    const headerRow = createElement('tr');

    const headers = [
      { text: 'Number', field: null },
      { text: 'Car', field: null },
      { text: 'Name', field: null },
      { text: 'Wins', field: 'wins' as SortField },
      { text: 'Best Time (seconds)', field: 'time' as SortField },
      { text: 'Actions', field: null },
    ];

    for (const header of headers) {
      const th = createElement('th', {
        textContent: header.text,
        className: header.field ? 'sortable' : '',
      });

      if (header.field) {
        th.addEventListener('click', () => this.handleSort(header.field!));
      }

      headerRow.append(th);
    }

    thead.append(headerRow);
    table.append(thead, this.tableBody);
    tableWrapper.append(table);

    return tableWrapper;
  }

  private handleSort(field: SortField): void {
    let order: SortOrder = 'ASC';

    if (this.currentSortField === field) {
      order = this.currentSortOrder === 'ASC' ? 'DESC' : 'ASC';
    }

    this.currentSortField = field;
    this.currentSortOrder = order;

    if (this.onSort) {
      this.onSort(field, order);
    }
  }

  renderWinners(winners: CarWithWinner[], currentPage: number): void {
    this.tableBody.innerHTML = '';

    const startPosition = (currentPage - 1) * WINNERS_PER_PAGE + 1;

    winners.forEach((winner, index) => {
      const row = new WinnerRow(winner, startPosition + index, {
        onDelete: (id) => {
          if (this.onDelete) this.onDelete(id);
        },
      });

      this.tableBody.append(row.getElement());
    });
  }

  renderPagination(currentPage: number, totalWinners: number): void {
    const totalPages = Math.ceil(totalWinners / WINNERS_PER_PAGE);

    this.paginationContainer.innerHTML = '';

    const pagination = new Pagination(currentPage, totalPages, {
      onPageChange: (page) => {
        if (this.onPageChange) this.onPageChange(page);
      },
    });

    this.paginationContainer.append(pagination.getElement());
  }

  updateHeader(totalWinners: number, currentPage: number): void {
    this.totalWinnersSpan.textContent = String(totalWinners);
    this.pageNumberSpan.textContent = String(currentPage);
  }

  updateSortIndicators(field: SortField, order: SortOrder): void {
    const headers = this.container.querySelectorAll('th.sortable');

    for (const header of headers) {
      header.classList.remove('sort-asc', 'sort-desc');
    }

    const fieldNames: Record<string, number> = {
      wins: 3,
      time: 4,
    };

    const headerIndex = fieldNames[field];
    if (headerIndex !== undefined) {
      const header = headers[headerIndex - 3];
      if (header) {
        header.classList.add(order === 'ASC' ? 'sort-asc' : 'sort-desc');
      }
    }
  }
}
