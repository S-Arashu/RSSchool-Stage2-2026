import { router } from './router/Router';
import { GarageController } from './controllers/GarageController';
import { WinnersController } from './controllers/WinnersController';
import './styles/main.css';
import './styles/garage.css';
import './styles/winners.css';

const garageController = new GarageController();
const winnersController = new WinnersController();

router.addRoute('/garage', garageController);
router.addRoute('/', garageController);
router.addRoute('/winners', winnersController);

router.init();
