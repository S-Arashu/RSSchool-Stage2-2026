import type {
  Car,
  Engine,
  Winner,
  DriveStatus,
  SortOrder,
  SortField,
  PaginatedResponse,
} from '../types';
import { API_BASE_URL, CARS_PER_PAGE, WINNERS_PER_PAGE } from '../utils/constants';

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  // garage API

  async getCars(page: number = 1): Promise<PaginatedResponse<Car>> {
    const response = await fetch(`${this.baseUrl}/garage?_page=${page}&_limit=${CARS_PER_PAGE}`);
    const items = await response.json();
    const total = Number(response.headers.get('X-Total-Count') || 0);
    return { items, total };
  }

  async getCar(id: number): Promise<Car> {
    const response = await fetch(`${this.baseUrl}/garage/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to get car with id ${id}`);
    }
    return response.json();
  }

  async createCar(name: string, color: string): Promise<Car> {
    const response = await fetch(`${this.baseUrl}/garage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color }),
    });
    return response.json();
  }

  async updateCar(id: number, name: string, color: string): Promise<Car> {
    const response = await fetch(`${this.baseUrl}/garage/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color }),
    });
    return response.json();
  }

  async deleteCar(id: number): Promise<void> {
    await fetch(`${this.baseUrl}/garage/${id}`, { method: 'DELETE' });
  }

  // engine API

  async startEngine(id: number): Promise<Engine> {
    const response = await fetch(`${this.baseUrl}/engine?id=${id}&status=started`, {
      method: 'PATCH',
    });
    return response.json();
  }

  async stopEngine(id: number): Promise<Engine> {
    const response = await fetch(`${this.baseUrl}/engine?id=${id}&status=stopped`, {
      method: 'PATCH',
    });
    return response.json();
  }

  async drive(id: number): Promise<DriveStatus> {
    const response = await fetch(`${this.baseUrl}/engine?id=${id}&status=drive`, {
      method: 'PATCH',
    });

    if (response.status === 500) {
      return { success: false };
    }

    return response.json();
  }

  // winners API

  async getWinners(
    page: number = 1,
    sort: SortField = 'id',
    order: SortOrder = 'ASC'
  ): Promise<PaginatedResponse<Winner>> {
    const response = await fetch(
      `${this.baseUrl}/winners?_page=${page}&_limit=${WINNERS_PER_PAGE}&_sort=${sort}&_order=${order}`
    );
    const items = await response.json();
    const total = Number(response.headers.get('X-Total-Count') || 0);
    return { items, total };
  }

  async getWinner(id: number): Promise<Winner> {
    const response = await fetch(`${this.baseUrl}/winners/${id}`);
    if (!response.ok) {
      throw new Error(`Winner with id ${id} not found`);
    }
    return response.json();
  }

  async createWinner(id: number, wins: number, time: number): Promise<Winner> {
    const response = await fetch(`${this.baseUrl}/winners`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, wins, time }),
    });
    return response.json();
  }

  async updateWinner(id: number, wins: number, time: number): Promise<Winner> {
    const response = await fetch(`${this.baseUrl}/winners/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wins, time }),
    });
    return response.json();
  }

  async deleteWinner(id: number): Promise<void> {
    await fetch(`${this.baseUrl}/winners/${id}`, { method: 'DELETE' });
  }

  async saveWinner(id: number, time: number): Promise<void> {
    try {
      const winner = await this.getWinner(id);
      const bestTime = Math.min(winner.time, time);
      await this.updateWinner(id, winner.wins + 1, bestTime);
    } catch {
      await this.createWinner(id, 1, time);
    }
  }
}

export const apiService = new ApiService(API_BASE_URL);
