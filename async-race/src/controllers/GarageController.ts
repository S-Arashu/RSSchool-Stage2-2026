import { GarageView } from '../views/GarageView';
import { CarModel } from '../models/Car.model';
import { router } from '../router/Router';

const GENERATE_CARS_COUNT = 100;

export class GarageController {
  private view: GarageView;
  private model: CarModel;

  constructor() {
    this.view = new GarageView();
    this.model = new CarModel();
    this.setupCallbacks();
  }

  private setupCallbacks(): void {
    this.view.setCallbacks({
      onCreateCar: (name, color) => this.handleCreateCar(name, color),
      onUpdateCar: (id, name, color) => this.handleUpdateCar(id, name, color),
      onDeleteCar: (id) => this.handleDeleteCar(id),
      onGenerate: () => this.handleGenerateCars(),
      onPageChange: (page) => this.handlePageChange(page),
    });
  }

  async init(): Promise<void> {
    const appContainer = router.getAppContainer();
    appContainer.append(this.view.render());
    await this.loadCars();
  }

  private async loadCars(): Promise<void> {
    await this.model.loadCars(this.model.getCurrentPage());
    this.updateView();
  }

  private updateView(): void {
    const cars = this.model.getCars();
    const totalCars = this.model.getTotalCars();
    const currentPage = this.model.getCurrentPage();

    this.view.renderCars(cars);
    this.view.renderPagination(currentPage, totalCars);
    this.view.updateHeader(totalCars, currentPage);
  }

  private async handleCreateCar(name: string, color: string): Promise<void> {
    await this.model.createCar(name, color);
    this.updateView();
  }

  private async handleUpdateCar(id: number, name: string, color: string): Promise<void> {
    await this.model.updateCar(id, name, color);
    this.updateView();
  }

  private async handleDeleteCar(id: number): Promise<void> {
    const confirmed = confirm('Are you sure you want to delete this car?');
    if (!confirmed) return;

    await this.model.deleteCar(id);
    this.updateView();
  }

  private async handleGenerateCars(): Promise<void> {
    await this.model.generateRandomCars(GENERATE_CARS_COUNT);
    this.updateView();
  }

  private async handlePageChange(page: number): Promise<void> {
    await this.model.loadCars(page);
    this.updateView();
  }

  destroy(): void {
    this.view.remove();
  }
}
