import type { CarWithWinner, SortField, SortOrder } from '../types';
import { apiService } from '../services/api.service';

export class WinnerModel {
  private winners: CarWithWinner[] = [];
  private totalWinners = 0;
  private currentPage = 1;
  private sortField: SortField = 'id';
  private sortOrder: SortOrder = 'ASC';

  async loadWinners(
    page: number = 1,
    sort: SortField = 'id',
    order: SortOrder = 'ASC'
  ): Promise<void> {
    const { items, total } = await apiService.getWinners(page, sort, order);

    const winnersWithCars = await Promise.all(
      items.map(async (winner) => {
        try {
          const car = await apiService.getCar(winner.id);
          return {
            ...car,
            wins: winner.wins,
            time: winner.time,
          };
        } catch {
          return {
            id: winner.id,
            name: 'Deleted Car',
            color: '#000000',
            wins: winner.wins,
            time: winner.time,
          };
        }
      })
    );

    this.winners = winnersWithCars;
    this.totalWinners = total;
    this.currentPage = page;
    this.sortField = sort;
    this.sortOrder = order;
  }

  getWinners(): CarWithWinner[] {
    return this.winners;
  }

  getTotalWinners(): number {
    return this.totalWinners;
  }

  getCurrentPage(): number {
    return this.currentPage;
  }

  getSortField(): SortField {
    return this.sortField;
  }

  getSortOrder(): SortOrder {
    return this.sortOrder;
  }

  async deleteWinner(id: number): Promise<void> {
    await apiService.deleteWinner(id);
    await this.loadWinners(this.currentPage, this.sortField, this.sortOrder);
  }
}
