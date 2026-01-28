export function showNotification(
  message: string,
  type: 'success' | 'error' | 'info' = 'info'
): void {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  document.body.append(notification);

  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

export function formatTime(seconds: number): string {
  return `${seconds.toFixed(2)}s`;
}

export function getRandomColor(): string {
  return `#${Math.floor(Math.random() * 16_777_215)
    .toString(16)
    .padStart(6, '0')}`;
}

export function getRandomCarName(): string {
  const brands = [
    'Tesla',
    'BMW',
    'Mercedes',
    'Audi',
    'Ford',
    'Toyota',
    'Honda',
    'Nissan',
    'Volkswagen',
    'Porsche',
  ];
  const models = [
    'Model S',
    'X5',
    'E-Class',
    'A4',
    'Mustang',
    'Camry',
    'Civic',
    'GT-R',
    'Golf',
    'Cayenne',
  ];

  const brand = brands[Math.floor(Math.random() * brands.length)];
  const model = models[Math.floor(Math.random() * models.length)];

  return `${brand} ${model}`;
}
