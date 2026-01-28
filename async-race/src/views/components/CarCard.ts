import { createElement } from '../../utils/createElement';
import { createCarSvg, updateCarSvgColor } from '../../utils/carIcon';
import type { Car } from '../../types';

export class CarCard {
  private car: Car;
  private element: HTMLElement;
  private carSvg: SVGElement;
  private onSelect?: (car: Car) => void;
  private onRemove?: (id: number) => void;
  private onStart?: (id: number) => void;
  private onStop?: (id: number) => void;

  constructor(
    car: Car,
    callbacks: {
      onSelect?: (car: Car) => void;
      onRemove?: (id: number) => void;
      onStart?: (id: number) => void;
      onStop?: (id: number) => void;
    } = {}
  ) {
    this.car = car;
    this.onSelect = callbacks.onSelect;
    this.onRemove = callbacks.onRemove;
    this.onStart = callbacks.onStart;
    this.onStop = callbacks.onStop;
    this.carSvg = createCarSvg(car.color);
    this.element = this.render();
  }

  private render(): HTMLElement {
    const container = createElement('div', {
      className: 'car-card',
      dataset: { carId: String(this.car.id) },
    });

    const controlsPanel = this.createControlsPanel();
    const raceTrack = this.createRaceTrack();

    container.append(controlsPanel, raceTrack);

    return container;
  }

  private createControlsPanel(): HTMLElement {
    const panel = createElement('div', { className: 'car-controls-panel' });

    const selectBtn = createElement('button', {
      textContent: 'Select',
      className: 'btn btn-select',
    });

    const removeBtn = createElement('button', {
      textContent: 'Remove',
      className: 'btn btn-remove',
    });

    const carName = createElement('span', {
      textContent: this.car.name,
      className: 'car-name',
    });

    selectBtn.addEventListener('click', () => {
      if (this.onSelect) this.onSelect(this.car);
    });

    removeBtn.addEventListener('click', () => {
      if (this.onRemove) this.onRemove(this.car.id);
    });

    panel.append(selectBtn, removeBtn, carName);

    return panel;
  }

  private createRaceTrack(): HTMLElement {
    const track = createElement('div', { className: 'race-track' });

    const engineControls = this.createEngineControls();
    const road = this.createRoad();

    track.append(engineControls, road);

    return track;
  }

  private createEngineControls(): HTMLElement {
    const controls = createElement('div', { className: 'engine-controls' });

    const startBtn = createElement('button', {
      textContent: 'A',
      className: 'btn-engine btn-start',
      dataset: { action: 'start' },
    });

    const stopBtn = createElement('button', {
      textContent: 'B',
      className: 'btn-engine btn-stop',
      dataset: { action: 'stop' },
      attributes: { disabled: 'true' },
    });

    startBtn.addEventListener('click', () => {
      if (this.onStart) {
        this.onStart(this.car.id);
        startBtn.setAttribute('disabled', 'true');
        stopBtn.removeAttribute('disabled');
      }
    });

    stopBtn.addEventListener('click', () => {
      if (this.onStop) {
        this.onStop(this.car.id);
        stopBtn.setAttribute('disabled', 'true');
        startBtn.removeAttribute('disabled');
      }
    });

    controls.append(startBtn, stopBtn);

    return controls;
  }

  private createRoad(): HTMLElement {
    const road = createElement('div', { className: 'road' });

    const carIconWrapper = createElement('div', {
      className: 'car-icon',
    });

    carIconWrapper.append(this.carSvg);

    const finishFlag = createElement('div', {
      className: 'finish-flag',
      textContent: '🏁',
    });

    road.append(carIconWrapper, finishFlag);

    return road;
  }

  getElement(): HTMLElement {
    return this.element;
  }

  getCarIcon(): HTMLElement | null {
    return this.element.querySelector('.car-icon');
  }

  updateCarColor(color: string): void {
    this.car.color = color;
    updateCarSvgColor(this.carSvg, color);
  }

  enableStart(): void {
    const startBtn = this.element.querySelector('.btn-start') as HTMLButtonElement;
    const stopBtn = this.element.querySelector('.btn-stop') as HTMLButtonElement;
    if (startBtn) startBtn.removeAttribute('disabled');
    if (stopBtn) stopBtn.setAttribute('disabled', 'true');
  }

  enableStop(): void {
    const startBtn = this.element.querySelector('.btn-start') as HTMLButtonElement;
    const stopBtn = this.element.querySelector('.btn-stop') as HTMLButtonElement;
    if (startBtn) startBtn.setAttribute('disabled', 'true');
    if (stopBtn) stopBtn.removeAttribute('disabled');
  }
}
