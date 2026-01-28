import { WinnersView } from '../views/WinnersView';
import { WinnerModel } from '../models/Winner.model';
import { router } from '../router/Router';
import type { SortField, SortOrder } from '../types';

export class WinnersController {
  private view: WinnersView;
  private model: WinnerModel;

  constructor() {
    this.view = new WinnersView();
    this.model = new WinnerModel();
    this.setupCallbacks();
  }

  private setupCallbacks(): void {
    this.view.setCallbacks({
      onPageChange: (page) => this.handlePageChange(page),
      onSort: (field, order) => this.handleSort(field, order),
      onDelete: (id) => this.handleDelete(id),
    });
  }

  async init(): Promise<void> {
    const appContainer = router.getAppContainer();
    appContainer.append(this.view.render());
    await this.loadWinners();
  }

  private async loadWinners(): Promise<void> {
    await this.model.loadWinners(
      this.model.getCurrentPage(),
      this.model.getSortField(),
      this.model.getSortOrder()
    );
    this.updateView();
  }

  private updateView(): void {
    const winners = this.model.getWinners();
    const totalWinners = this.model.getTotalWinners();
    const currentPage = this.model.getCurrentPage();
    const sortField = this.model.getSortField();
    const sortOrder = this.model.getSortOrder();

    this.view.renderWinners(winners, currentPage);
    this.view.renderPagination(currentPage, totalWinners);
    this.view.updateHeader(totalWinners, currentPage);
    this.view.updateSortIndicators(sortField, sortOrder);
  }

  private async handlePageChange(page: number): Promise<void> {
    await this.model.loadWinners(page, this.model.getSortField(), this.model.getSortOrder());
    this.updateView();
  }

  private async handleSort(field: SortField, order: SortOrder): Promise<void> {
    await this.model.loadWinners(this.model.getCurrentPage(), field, order);
    this.updateView();
  }

  private async handleDelete(id: number): Promise<void> {
    await this.model.deleteWinner(id);
    this.updateView();
  }

  destroy(): void {
    this.view.remove();
  }
}
