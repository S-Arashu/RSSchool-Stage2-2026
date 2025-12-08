import Loader from './loader';

class AppLoader extends Loader {
  constructor() {
    const apiUrl = process.env.API_URL ?? 'https://newsapi.org/v2';
    const apiKey = process.env.API_KEY ?? '';
    if (!apiKey) console.warn('API_KEY missing');
    super(apiUrl, { apiKey });
  }
}

export default AppLoader;
