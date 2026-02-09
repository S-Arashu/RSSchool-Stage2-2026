import {
  AppRoute,
  type LoginData,
  type User,
  WSMessageType,
  type WSMessage,
} from '../../models/types';
import { LoginValidator, PasswordValidator } from '../../utils/validators';
import { DOMHelper } from '../../utils/helpers';
import { WebSocketService } from '../../api/websocket.service';
import { StateManager } from '../../state/state.manager';
import './login.styles.css';

export class LoginPage {
  private container: HTMLElement;
  private wsService: WebSocketService;
  private stateManager: StateManager;
  private onLoginSuccess: () => void;

  private loginInput!: HTMLInputElement;
  private passwordInput!: HTMLInputElement;
  private loginError!: HTMLElement;
  private passwordError!: HTMLElement;
  private submitButton!: HTMLButtonElement;
  private generalError!: HTMLElement;

  constructor(
    container: HTMLElement,
    wsService: WebSocketService,
    stateManager: StateManager,
    onLoginSuccess: () => void
  ) {
    this.container = container;
    this.wsService = wsService;
    this.stateManager = stateManager;
    this.onLoginSuccess = onLoginSuccess;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const wrapper = DOMHelper.createElement('div', 'login-page');
    const formContainer = this.createLoginForm();

    wrapper.appendChild(formContainer);
    this.container.appendChild(wrapper);

    this.setupEventListeners();
    this.setupWSHandlers();
  }

  private createLoginForm(): HTMLElement {
    const form = DOMHelper.createElement('form', 'login-form');
    form.setAttribute('novalidate', 'true');

    const title = DOMHelper.createElement('h1', 'login-title', 'Fun Chat');
    const subtitle = DOMHelper.createElement('p', 'login-subtitle', 'Connect with friends');

    const loginGroup = this.createInputGroup('login', 'Login', 'text');
    const passwordGroup = this.createInputGroup('password', 'Password', 'password');

    this.generalError = DOMHelper.createElement('div', 'error-message general-error');
    this.generalError.style.display = 'none';

    this.submitButton = DOMHelper.createElement('button', 'login-button', 'Sign In');
    this.submitButton.type = 'submit';

    const aboutLink = DOMHelper.createElement('a', 'about-link', 'About this app');
    aboutLink.setAttribute('href', AppRoute.ABOUT);

    form.append(
      title,
      subtitle,
      loginGroup,
      passwordGroup,
      this.generalError,
      this.submitButton,
      aboutLink
    );

    return form;
  }

  private createInputGroup(id: string, label: string, type: string): HTMLElement {
    const group = DOMHelper.createElement('div', 'input-group');

    const labelElement = DOMHelper.createElement('label', 'input-label', label);
    labelElement.setAttribute('for', id);

    const input = DOMHelper.createElement('input', 'input-field');
    input.type = type;
    input.id = id;
    input.name = id;
    input.required = true;

    const error = DOMHelper.createElement('div', 'error-message');
    error.style.display = 'none';

    if (id === 'login') {
      this.loginInput = input;
      this.loginError = error;
    } else {
      this.passwordInput = input;
      this.passwordError = error;
    }

    group.append(labelElement, input, error);
    return group;
  }

  private setupEventListeners(): void {
    const form = this.container.querySelector('.login-form') as HTMLFormElement;

    this.loginInput.addEventListener('input', () => {
      this.validateLoginField();
    });

    this.passwordInput.addEventListener('input', () => {
      this.validatePasswordField();
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.handleSubmit();
    });

    const aboutLink = form.querySelector('.about-link');
    aboutLink?.addEventListener('click', (event) => {
      event.preventDefault();
      const router = (window as unknown as { router: { navigate: (path: string) => void } }).router;
      router.navigate(AppRoute.ABOUT);
    });
  }

  private validateLoginField(): boolean {
    const validation = LoginValidator.validate(this.loginInput.value);

    if (!validation.isValid) {
      this.showError(this.loginError, validation.error);
      return false;
    }

    this.hideError(this.loginError);
    return true;
  }

  private validatePasswordField(): boolean {
    const validation = PasswordValidator.validate(this.passwordInput.value);

    if (!validation.isValid) {
      this.showError(this.passwordError, validation.error);
      return false;
    }

    this.hideError(this.passwordError);
    return true;
  }

  private showError(errorElement: HTMLElement, message: string): void {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  private hideError(errorElement: HTMLElement): void {
    errorElement.style.display = 'none';
  }

  private handleSubmit(): void {
    const isLoginValid = this.validateLoginField();
    const isPasswordValid = this.validatePasswordField();

    if (!isLoginValid && !isPasswordValid) {
      return;
    }

    this.submitButton.disabled = true;
    this.submitButton.textContent = 'Signing in...';

    const loginData: LoginData = {
      login: this.loginInput.value.trim(),
      password: this.passwordInput.value,
    };

    this.sendLoginRequest(loginData);
  }

  private sendLoginRequest(loginData: LoginData): void {
    const message: WSMessage<LoginData> = {
      id: null,
      type: WSMessageType.USER_LOGIN,
      payload: loginData,
    };

    this.wsService.send(message);
  }

  private setupWSHandlers(): void {
    this.wsService.on<{ user: User } | { error: string }>(WSMessageType.USER_LOGIN, (payload) => {
      if ('user' in payload) {
        this.handleLoginSuccess(payload.user);
      } else if ('error' in payload) {
        this.handleLoginError(payload.error);
      }
    });
  }

  private handleLoginSuccess(user: User): void {
    this.stateManager.setCurrentUser(user);
    this.onLoginSuccess();
  }

  private handleLoginError(error: string): void {
    this.showError(this.generalError, error);
    this.submitButton.disabled = false;
    this.submitButton.textContent = 'Sign In';
  }

  destroy(): void {
    this.wsService.off(WSMessageType.USER_LOGIN);
  }
}
