import type { UserCallback } from '../models/types';
import { createElement } from '../utils/CreateElement';
import { Validator } from '../utils/Validator';

import { BaseView } from './BaseView';

export class LoginView extends BaseView {
  private firstNameInput: HTMLInputElement | null = null;

  private lastNameInput: HTMLInputElement | null = null;

  private firstNameError: HTMLElement | null = null;

  private lastNameError: HTMLElement | null = null;

  private loginButton: HTMLButtonElement | null = null;

  private loginCallback: UserCallback | null = null;

  constructor(parentElement: HTMLElement) {
    super(parentElement, 'login-screen');
  }

  public onLogin(callback: UserCallback): void {
    this.loginCallback = callback;
  }

  public render(): void {
    this.clear();

    const wrapper = createElement('div', {
      className: 'login-wrapper',
    });

    const card = createElement('div', {
      className: 'login-card',
    });

    const title = createElement('h1', {
      className: 'login-title',
      textContent: 'RSS Puzzle',
    });

    const form = createElement('div', {
      className: 'login-form',
    });

    const firstNameGroup = createElement('div', {
      className: 'form-group',
    });

    const firstNameLabel = createElement('label', {
      className: 'form-label',
      textContent: 'First Name',
      attributes: { for: 'firstName' },
    });

    this.firstNameInput = createElement('input', {
      className: 'form-input',
      attributes: {
        type: 'text',
        id: 'firstName',
        placeholder: 'Enter your first name',
        required: 'true',
      },
    }) as HTMLInputElement;

    this.firstNameError = createElement('div', {
      className: 'form-error',
    });

    firstNameGroup.appendChild(firstNameLabel);
    firstNameGroup.appendChild(this.firstNameInput);
    firstNameGroup.appendChild(this.firstNameError);

    const lastNameGroup = createElement('div', {
      className: 'form-group',
    });

    const lastNameLabel = createElement('label', {
      className: 'form-label',
      textContent: 'Last Name (Surname)',
      attributes: { for: 'lastName' },
    });

    this.lastNameInput = createElement('input', {
      className: 'form-input',
      attributes: {
        type: 'text',
        id: 'lastName',
        placeholder: 'Enter your last name',
        required: 'true',
      },
    }) as HTMLInputElement;

    this.lastNameError = createElement('div', {
      className: 'form-error',
    });

    lastNameGroup.appendChild(lastNameLabel);
    lastNameGroup.appendChild(this.lastNameInput);
    lastNameGroup.appendChild(this.lastNameError);

    this.loginButton = createElement('button', {
      className: 'login-button disabled',
      textContent: 'Login',
      attributes: {
        type: 'button',
        disabled: 'true',
      },
    }) as HTMLButtonElement;

    form.appendChild(firstNameGroup);
    form.appendChild(lastNameGroup);
    form.appendChild(this.loginButton);

    card.appendChild(title);
    card.appendChild(form);
    wrapper.appendChild(card);
    this.container.appendChild(wrapper);

    this.attachEventListeners();
  }

  private attachEventListeners(): void {
    if (!this.firstNameInput || !this.lastNameInput || !this.loginButton) {
      return;
    }

    this.firstNameInput.addEventListener('input', () => {
      this.validateFirstName();
      this.updateButtonState();
    });

    this.firstNameInput.addEventListener('blur', () => {
      this.validateFirstName();
    });

    this.lastNameInput.addEventListener('input', () => {
      this.validateLastName();
      this.updateButtonState();
    });

    this.lastNameInput.addEventListener('blur', () => {
      this.validateLastName();
    });

    this.loginButton.addEventListener('click', () => {
      this.handleLogin();
    });

    this.firstNameInput.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.handleLogin();
      }
    });

    this.lastNameInput.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.handleLogin();
      }
    });
  }

  private validateFirstName(): boolean {
    if (!this.firstNameInput || !this.firstNameError) {
      return false;
    }

    const { value } = this.firstNameInput;
    const result = Validator.validateFirstName(value);

    if (result.isValid) {
      this.firstNameInput.classList.remove('error');
      this.firstNameError.textContent = '';
      return true;
    }
    this.firstNameInput.classList.add('error');
    this.firstNameError.textContent = result.error || '';
    return false;
  }

  private validateLastName(): boolean {
    if (!this.lastNameInput || !this.lastNameError) {
      return false;
    }

    const { value } = this.lastNameInput;
    const result = Validator.validateLastName(value);

    if (result.isValid) {
      this.lastNameInput.classList.remove('error');
      this.lastNameError.textContent = '';
      return true;
    }
    this.lastNameInput.classList.add('error');
    this.lastNameError.textContent = result.error || '';
    return false;
  }

  private updateButtonState(): void {
    if (!this.firstNameInput || !this.lastNameInput || !this.loginButton) {
      return;
    }

    const isFirstNameValid = this.validateFirstName();
    const isLastNameValid = this.validateLastName();

    if (isFirstNameValid && isLastNameValid) {
      this.loginButton.disabled = false;
      this.loginButton.classList.remove('disabled');
    } else {
      this.loginButton.disabled = true;
      this.loginButton.classList.add('disabled');
    }
  }

  private handleLogin(): void {
    if (!this.firstNameInput || !this.lastNameInput || !this.loginButton) {
      return;
    }

    const isFirstNameValid = this.validateFirstName();
    const isLastNameValid = this.validateLastName();

    if (isFirstNameValid && isLastNameValid && !this.loginButton.disabled) {
      const firstName = this.firstNameInput.value;
      const lastName = this.lastNameInput.value;

      if (this.loginCallback) {
        this.loginCallback(firstName, lastName);
      }
    }
  }
}
