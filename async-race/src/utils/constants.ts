export const API_BASE_URL = 'http://localhost:3000';

export const CARS_PER_PAGE = 7;
export const WINNERS_PER_PAGE = 10;

export const ROUTES = {
  GARAGE: '/garage',
  WINNERS: '/winners',
} as const;

export const CAR_BRANDS = [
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
] as const;

export const CAR_MODELS = [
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
] as const;
