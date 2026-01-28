import { BaseView } from './BaseView';
import { createElement } from '../utils/createElement';
import { CarForm } from './components/CarForm';
import { CarCard } from './components/CarCard';
import { Pagination } from './components/Pagination';
import type { Car } from '../types';
import { CARS_PER_PAGE } from '../utils/constants';

export class GarageView extends BaseView {
  private createForm: CarForm;
  private updateForm: CarForm;
  private carsContainer: HTMLElement;
  private paginationContainer: HTMLElement;
  private totalCarsSpan: HTMLElement;
  private pageNumberSpan: HTMLElement;
  private raceBtn: HTMLButtonElement;
  private resetBtn: HTMLButtonElement;
  private generateBtn: HTMLButtonElement;

  private onCreateCar?: (name: string, color: string) => void;
  private onUpdateCar?: (id: number, name: string, color: string) => void;
  private onDeleteCar?: (id: number) => void;
  private onSelectCar?: (car: Car) => void;
  private onStartCar?: (id: number) => void;
  private onStopCar?: (id: number) => void;
  private onRace?: () => void;
  private onReset?: () => void;
  private onGenerate?: () => void;
  private onPageChange?: (page: number) => void;

  private selectedCarId: number | null = null;

  constructor() {
    super();
    this.createForm = new CarForm('create', {
      onSubmit: (data) => this.handleCreate(data),
    });
    this.updateForm = new CarForm('update', {
      onSubmit: (data) => this.handleUpdate(data),
    });
    this.carsContainer = createElement('div', { className: 'cars-container' });
    this.paginationContainer = createElement('div', { className: 'pagination-wrapper' });
    this.totalCarsSpan = createElement('span', { textContent: '0' });
    this.pageNumberSpan = createElement('span', { textContent: '1' });
    this.raceBtn = createElement('button', {
      textContent: 'Race',
      className: 'btn btn-race',
    }) as HTMLButtonElement;
    this.resetBtn = createElement('button', {
      textContent: 'Reset',
      className: 'btn btn-reset',
    }) as HTMLButtonElement;
    this.generateBtn = createElement('button', {
      textContent: 'Generate Cars',
      className: 'btn btn-generate',
    }) as HTMLButtonElement;
  }

  setCallbacks(callbacks: {
    onCreateCar?: (name: string, color: string) => void;
    onUpdateCar?: (id: number, name: string, color: string) => void;
    onDeleteCar?: (id: number) => void;
    onSelectCar?: (car: Car) => void;
    onStartCar?: (id: number) => void;
    onStopCar?: (id: number) => void;
    onRace?: () => void;
    onReset?: () => void;
    onGenerate?: () => void;
    onPageChange?: (page: number) => void;
  }): void {
    this.onCreateCar = callbacks.onCreateCar;
    this.onUpdateCar = callbacks.onUpdateCar;
    this.onDeleteCar = callbacks.onDeleteCar;
    this.onSelectCar = callbacks.onSelectCar;
    this.onStartCar = callbacks.onStartCar;
    this.onStopCar = callbacks.onStopCar;
    this.onRace = callbacks.onRace;
    this.onReset = callbacks.onReset;
    this.onGenerate = callbacks.onGenerate;
    this.onPageChange = callbacks.onPageChange;
  }

  private handleCreate(data: { name: string; color: string }): void {
    if (this.onCreateCar) {
      this.onCreateCar(data.name, data.color);
    }
  }

  private handleUpdate(data: { name: string; color: string }): void {
    if (this.onUpdateCar && this.selectedCarId !== null) {
      this.onUpdateCar(this.selectedCarId, data.name, data.color);
      this.selectedCarId = null;
      this.updateForm.reset();
    }
  }

  render(): HTMLElement {
    this.container = createElement('div', { className: 'garage-page' });

    const header = this.createHeader();
    const formsSection = this.createFormsSection();
    const controlsSection = this.createControlsSection();

    this.container.append(
      header,
      formsSection,
      controlsSection,
      this.carsContainer,
      this.paginationContainer
    );

    return this.container;
  }

  private createHeader(): HTMLElement {
    const header = createElement('div', { className: 'garage-header' });

    const title = createElement('h1', {
      textContent: 'Garage (',
      className: 'page-title',
    });

    title.append(this.totalCarsSpan, document.createTextNode(')'));

    const pageInfo = createElement('h2', {
      textContent: 'Page #',
      className: 'page-subtitle',
    });

    pageInfo.append(this.pageNumberSpan);

    header.append(title, pageInfo);

    return header;
  }

  private createFormsSection(): HTMLElement {
    const section = createElement('div', { className: 'forms-section' });

    const createSection = createElement('div', { className: 'form-wrapper' });
    const updateSection = createElement('div', { className: 'form-wrapper' });

    createSection.append(this.createForm.getElement());
    updateSection.append(this.updateForm.getElement());

    section.append(createSection, updateSection);

    return section;
  }

  private createControlsSection(): HTMLElement {
    const section = createElement('div', { className: 'race-controls' });

    this.raceBtn.addEventListener('click', () => {
      if (this.onRace) this.onRace();
    });

    this.resetBtn.addEventListener('click', () => {
      if (this.onReset) this.onReset();
    });

    this.generateBtn.addEventListener('click', () => {
      if (this.onGenerate) this.onGenerate();
    });

    section.append(this.raceBtn, this.resetBtn, this.generateBtn);

    return section;
  }

  renderCars(cars: Car[]): void {
    this.carsContainer.innerHTML = '';

    for (const car of cars) {
      const carCard = new CarCard(car, {
        onSelect: (selectedCar) => {
          this.selectedCarId = selectedCar.id;
          this.updateForm.setValues(selectedCar.name, selectedCar.color);
          if (this.onSelectCar) this.onSelectCar(selectedCar);
        },
        onRemove: (id) => {
          if (this.onDeleteCar) this.onDeleteCar(id);
        },
        onStart: (id) => {
          if (this.onStartCar) this.onStartCar(id);
        },
        onStop: (id) => {
          if (this.onStopCar) this.onStopCar(id);
        },
      });

      this.carsContainer.append(carCard.getElement());
    }
  }

  renderPagination(currentPage: number, totalCars: number): void {
    const totalPages = Math.ceil(totalCars / CARS_PER_PAGE);

    this.paginationContainer.innerHTML = '';

    const pagination = new Pagination(currentPage, totalPages, {
      onPageChange: (page) => {
        if (this.onPageChange) this.onPageChange(page);
      },
    });

    this.paginationContainer.append(pagination.getElement());
  }

  updateHeader(totalCars: number, currentPage: number): void {
    this.totalCarsSpan.textContent = String(totalCars);
    this.pageNumberSpan.textContent = String(currentPage);
  }

  updateCarProgress(carId: number, progress: number): void {
    const carCard = this.carsContainer.querySelector(
      `.car-card[data-car-id="${carId}"]`
    ) as HTMLElement;
    if (!carCard) return;

    const road = carCard.querySelector('.road') as HTMLElement;
    const carIcon = carCard.querySelector('.car-icon') as HTMLElement;
    const padding = 32;

    if (road && carIcon) {
      const roadWidth = road.offsetWidth;
      const carWidth = carIcon.offsetWidth;
      const finishFlag = road.querySelector('.finish-flag') as HTMLElement;
      const flagWidth = finishFlag ? finishFlag.offsetWidth : 0;

      const maxDistance = roadWidth - carWidth - flagWidth - padding;
      const newPosition = progress * maxDistance;

      carIcon.style.left = `${newPosition}px`;
    }
  }

  resetCarPosition(carId: number): void {
    const carCard = this.carsContainer.querySelector(
      `.car-card[data-car-id="${carId}"]`
    ) as HTMLElement;
    if (!carCard) return;

    const carIcon = carCard.querySelector('.car-icon') as HTMLElement;
    if (carIcon) {
      carIcon.style.left = '0px';
    }

    const startBtn = carCard.querySelector('.btn-start') as HTMLButtonElement;
    const stopBtn = carCard.querySelector('.btn-stop') as HTMLButtonElement;

    if (startBtn) startBtn.removeAttribute('disabled');
    if (stopBtn) stopBtn.setAttribute('disabled', 'true');
  }

  disableRaceControls(): void {
    this.raceBtn.setAttribute('disabled', 'true');
    this.generateBtn.setAttribute('disabled', 'true');
  }

  enableRaceControls(): void {
    this.raceBtn.removeAttribute('disabled');
    this.generateBtn.removeAttribute('disabled');
  }

  enableAllStartButtons(): void {
    const startButtons = this.carsContainer.querySelectorAll('.btn-start');
    for (const button of startButtons) {
      (button as HTMLButtonElement).removeAttribute('disabled');
    }

    const stopButtons = this.carsContainer.querySelectorAll('.btn-stop');
    for (const button of stopButtons) {
      (button as HTMLButtonElement).setAttribute('disabled', 'true');
    }
  }

  setGenerateButtonState(disabled: boolean, text: string): void {
    if (disabled) {
      this.generateBtn.setAttribute('disabled', 'true');
    } else {
      this.generateBtn.removeAttribute('disabled');
    }
    this.generateBtn.textContent = text;
  }
}
