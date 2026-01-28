import { createElement } from '../../utils/createElement';
import { createCarSvg } from '../../utils/carIcon';
import type { CarWithWinner } from '../../types';

export class WinnerRow {
  private winner: CarWithWinner;
  private position: number;
  private element: HTMLElement;
  private onDelete?: (id: number) => void;

  constructor(
    winner: CarWithWinner,
    position: number,
    callbacks: {
      onDelete?: (id: number) => void;
    } = {}
  ) {
    this.winner = winner;
    this.position = position;
    this.onDelete = callbacks.onDelete;
    this.element = this.render();
  }

  private render(): HTMLElement {
    const row = createElement('tr', {
      className: 'winner-row',
      dataset: { winnerId: String(this.winner.id) },
    });

    const numberCell = createElement('td', {
      textContent: String(this.position),
      className: 'cell-number',
    });

    const carCell = createElement('td', { className: 'cell-car' });
    const carIconWrapper = createElement('div', {
      className: 'car-icon-small',
    });

    const carSvg = createCarSvg(this.winner.color);
    carSvg.setAttribute('width', '50');
    carSvg.setAttribute('height', '33');
    carIconWrapper.append(carSvg);

    carCell.append(carIconWrapper);

    const nameCell = createElement('td', {
      textContent: this.winner.name,
      className: 'cell-name',
    });

    const winsCell = createElement('td', {
      textContent: String(this.winner.wins || 0),
      className: 'cell-wins',
    });

    const timeCell = createElement('td', {
      textContent: this.winner.time ? `${this.winner.time.toFixed(2)}s` : 'N/A',
      className: 'cell-time',
    });

    const actionsCell = createElement('td', { className: 'cell-actions' });
    const deleteBtn = createElement('button', {
      textContent: 'Delete',
      className: 'btn btn-delete-winner',
    });

    deleteBtn.addEventListener('click', () => {
      if (this.onDelete) {
        this.onDelete(this.winner.id);
      }
    });

    actionsCell.append(deleteBtn);

    row.append(numberCell, carCell, nameCell, winsCell, timeCell, actionsCell);

    return row;
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
