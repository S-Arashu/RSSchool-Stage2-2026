import { apiService } from '../services/api.service';
// import type { Engine } from '../types';

type AnimationState = {
  animationId: number | null;
  startTime: number;
  duration: number;
};

export class RaceModel {
  private animations: Map<number, AnimationState> = new Map();

  async startCar(
    carId: number,
    onProgress: (carId: number, progress: number) => void
  ): Promise<{ success: boolean; time: number }> {
    const { velocity, distance } = await apiService.startEngine(carId);
    const duration = distance / velocity;

    const startTime = performance.now();
    this.animations.set(carId, {
      animationId: null,
      startTime,
      duration,
    });

    const animate = (currentTime: number): void => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      onProgress(carId, progress);

      const state = this.animations.get(carId);
      if (state && progress < 1) {
        state.animationId = requestAnimationFrame(animate);
      }
    };

    const animationId = requestAnimationFrame(animate);
    const state = this.animations.get(carId);
    if (state) {
      state.animationId = animationId;
    }

    const driveResult = await apiService.drive(carId);

    if (!driveResult.success) {
      this.stopAnimation(carId);
      return { success: false, time: duration / 1000 };
    }

    return { success: true, time: duration / 1000 };
  }

  async stopCar(carId: number): Promise<void> {
    await apiService.stopEngine(carId);
    this.stopAnimation(carId);
  }

  private stopAnimation(carId: number): void {
    const state = this.animations.get(carId);
    if (state?.animationId) {
      cancelAnimationFrame(state.animationId);
    }
    this.animations.delete(carId);
  }

  stopAllCars(): void {
    for (const carId of this.animations.keys()) {
      this.stopAnimation(carId);
    }
  }

  isCarRunning(carId: number): boolean {
    return this.animations.has(carId);
  }
}
