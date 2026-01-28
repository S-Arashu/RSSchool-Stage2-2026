import { GarageView } from '../views/GarageView';
import { CarModel } from '../models/Car.model';
import { RaceModel } from '../models/Race.model';
import { router } from '../router/Router';
import { apiService } from '../services/api.service';
// import { createElement } from '../utils/createElement';
import { showNotification } from '../utils/helpers';

const GENERATE_CARS_COUNT = 100;

export class GarageController {
  private view: GarageView;
  private carModel: CarModel;
  private raceModel: RaceModel;

  constructor() {
    this.view = new GarageView();
    this.carModel = new CarModel();
    this.raceModel = new RaceModel();
    this.setupCallbacks();
  }

  private setupCallbacks(): void {
    this.view.setCallbacks({
      onCreateCar: (name, color) => this.handleCreateCar(name, color),
      onUpdateCar: (id, name, color) => this.handleUpdateCar(id, name, color),
      onDeleteCar: (id) => this.handleDeleteCar(id),
      onStartCar: (id) => this.handleStartCar(id),
      onStopCar: (id) => this.handleStopCar(id),
      onRace: () => this.handleRace(),
      onReset: () => this.handleReset(),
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
    await this.carModel.loadCars(this.carModel.getCurrentPage());
    this.updateView();
  }

  private updateView(): void {
    const cars = this.carModel.getCars();
    const totalCars = this.carModel.getTotalCars();
    const currentPage = this.carModel.getCurrentPage();

    this.view.renderCars(cars);
    this.view.renderPagination(currentPage, totalCars);
    this.view.updateHeader(totalCars, currentPage);
  }

  private async handleCreateCar(name: string, color: string): Promise<void> {
    try {
      await this.carModel.createCar(name, color);
      this.updateView();
      showNotification(`Car "${name}" created successfully!`, 'success');
    } catch (error) {
      console.error('Failed to create car:', error);
      showNotification('Failed to create car', 'error');
    }
  }

  private async handleUpdateCar(id: number, name: string, color: string): Promise<void> {
    await this.carModel.updateCar(id, name, color);
    this.updateView();
  }

  private async handleDeleteCar(id: number): Promise<void> {
    // const confirmed = confirm('Are you sure you want to delete this car?');
    // if (!confirmed) return;

    await this.carModel.deleteCar(id);
    await apiService.deleteWinner(id).catch(() => {});
    this.updateView();
  }

  private async handleStartCar(id: number): Promise<void> {
    try {
      const result = await this.raceModel.startCar(id, (carId, progress) => {
        this.view.updateCarProgress(carId, progress);
      });

      if (!result.success) {
        showNotification(`Car ${id} engine broke down!`, 'error');
      }
    } catch (error) {
      console.error(`Failed to start car ${id}:`, error);
      showNotification('Failed to start car', 'error');
    }
  }

  private async handleStopCar(id: number): Promise<void> {
    await this.raceModel.stopCar(id);
    this.view.resetCarPosition(id);
  }

  private async handleRace(): Promise<void> {
    const cars = this.carModel.getCars();

    if (cars.length === 0) {
      showNotification('No cars in the garage!', 'error');
      return;
    }

    this.view.disableRaceControls();

    try {
      const racePromises = cars.map(async (car) => {
        try {
          const result = await this.raceModel.startCar(car.id, (carId, progress) => {
            this.view.updateCarProgress(carId, progress);
          });
          return { carId: car.id, carName: car.name, ...result };
        } catch (error) {
          console.error(`Car ${car.id} failed to start:`, error);
          return { carId: car.id, carName: car.name, success: false, time: 0 };
        }
      });

      const results = await Promise.all(racePromises);
      const successfulCars = results.filter((result) => result.success);

      if (successfulCars.length > 0) {
        successfulCars.sort((a, b) => a.time - b.time);
        const winner = successfulCars[0];

        showNotification(`${winner.carName} wins! Time: ${winner.time.toFixed(2)}s`, 'success');

        await apiService.saveWinner(winner.carId, winner.time);
      } else {
        showNotification('No winner - all cars broke down!', 'error');
      }
    } catch (error) {
      console.error('Race failed:', error);
      showNotification('Race failed. Please try again.', 'error');
    } finally {
      this.view.enableRaceControls();
    }
  }

  private async handleReset(): Promise<void> {
    const cars = this.carModel.getCars();
    for (const car of cars) {
      if (this.raceModel.isCarRunning(car.id)) {
        await this.raceModel.stopCar(car.id);
      }
      this.view.resetCarPosition(car.id);
    }

    this.view.enableAllStartButtons();
  }

  private async handleGenerateCars(): Promise<void> {
    try {
      this.view.setGenerateButtonState(true, 'Generating...');

      await this.carModel.generateRandomCars(GENERATE_CARS_COUNT);
      this.updateView();
      showNotification(`${GENERATE_CARS_COUNT} cars generated!`, 'success');
    } catch (error) {
      console.error('Failed to generate cars:', error);
      showNotification('Failed to generate cars', 'error');
    } finally {
      this.view.setGenerateButtonState(false, 'Generate Cars');
    }
  }

  private async handlePageChange(page: number): Promise<void> {
    await this.carModel.loadCars(page);
    this.updateView();
  }

  destroy(): void {
    this.raceModel.stopAllCars();
    this.view.remove();
  }
}
