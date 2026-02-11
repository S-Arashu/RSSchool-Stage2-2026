import './styles/reset.css';
import './styles/main.css';
import { App } from './app/app';

const root = document.body;

if (!root) {
  throw new Error('Root element not found');
}

const app = new App(root);
app.init().catch((error) => {
  console.error('Failed to initialize app:', error);
});
