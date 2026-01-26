import type { Car } from '../types';
import { apiService } from '../services/api.service';

export class CarModel {
  private cars: Car[] = [];
  private totalCars = 0;
  private currentPage = 1;

  async loadCars(page: number = 1): Promise<void> {
    const { items, total } = await apiService.getCars(page);
    this.cars = items;
    this.totalCars = total;
    this.currentPage = page;
  }

  getCars(): Car[] {
    return this.cars;
  }

  getTotalCars(): number {
    return this.totalCars;
  }

  getCurrentPage(): number {
    return this.currentPage;
  }

  async createCar(name: string, color: string): Promise<Car> {
    const car = await apiService.createCar(name, color);
    await this.loadCars(this.currentPage);
    return car;
  }

  async updateCar(id: number, name: string, color: string): Promise<Car> {
    const car = await apiService.updateCar(id, name, color);
    await this.loadCars(this.currentPage);
    return car;
  }

  async deleteCar(id: number): Promise<void> {
    await apiService.deleteCar(id);
    await this.loadCars(this.currentPage);
  }

  async generateRandomCars(count: number): Promise<void> {
    const { CAR_BRANDS, CAR_MODELS } = await import('../utils/constants');
    const promises = [];

    for (let i = 0; i < count; i++) {
      const brand = CAR_BRANDS[Math.floor(Math.random() * CAR_BRANDS.length)];
      const model = CAR_MODELS[Math.floor(Math.random() * CAR_MODELS.length)];
      const name = `${brand} ${model}`;
      const color = `#${Math.floor(Math.random() * 16_777_215)
        .toString(16)
        .padStart(6, '0')}`;
      promises.push(apiService.createCar(name, color));
    }

    await Promise.all(promises);
    await this.loadCars(1);
  }
}
