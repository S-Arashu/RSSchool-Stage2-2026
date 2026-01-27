import { createElement } from '../../utils/createElement';

type FormData = {
  name: string;
  color: string;
};

export class CarForm {
  private element: HTMLElement;
  private nameInput: HTMLInputElement;
  private colorInput: HTMLInputElement;
  private submitBtn: HTMLButtonElement;
  private onSubmit?: (data: FormData) => void;
  private mode: 'create' | 'update';

  constructor(
    mode: 'create' | 'update',
    callbacks: {
      onSubmit?: (data: FormData) => void;
    } = {}
  ) {
    this.mode = mode;
    this.onSubmit = callbacks.onSubmit;
    this.element = this.render();
    this.nameInput = this.element.querySelector('.car-name-input') as HTMLInputElement;
    this.colorInput = this.element.querySelector('.car-color-input') as HTMLInputElement;
    this.submitBtn = this.element.querySelector('.submit-btn') as HTMLButtonElement;
  }

  private render(): HTMLElement {
    const form = createElement('div', { className: 'car-form' });

    const nameInput = createElement('input', {
      className: 'car-name-input',
      attributes: {
        type: 'text',
        placeholder: 'Enter car name',
      },
    }) as HTMLInputElement;

    const colorInput = createElement('input', {
      className: 'car-color-input',
      attributes: {
        type: 'color',
        value: '#000000',
      },
    }) as HTMLInputElement;

    const submitBtn = createElement('button', {
      textContent: this.mode === 'create' ? 'Create' : 'Update',
      className: `submit-btn btn-${this.mode}`,
    }) as HTMLButtonElement;

    if (this.mode === 'update') {
      submitBtn.setAttribute('disabled', 'true');
    }

    submitBtn.addEventListener('click', () => this.handleSubmit());

    form.append(nameInput, colorInput, submitBtn);

    return form;
  }

  private handleSubmit(): void {
    const name = this.nameInput.value.trim();
    const color = this.colorInput.value;

    if (!name) {
      const results = createElement('div', {
        textContent: 'Please enter car name',
        className: 'check',
      }) as HTMLDivElement;
      const top = 250;
      results.style.top = top + window.pageYOffset + 'px';
      document.body.append(results);
      setTimeout(() => results.remove(), 2000);
      return;
    }

    if (this.onSubmit) {
      this.onSubmit({ name, color });
    }

    if (this.mode === 'create') {
      this.reset();
    }
  }

  setValues(name: string, color: string): void {
    this.nameInput.value = name;
    this.colorInput.value = color;
    this.submitBtn.removeAttribute('disabled');
  }

  reset(): void {
    this.nameInput.value = '';
    this.colorInput.value = '#000000';
    if (this.mode === 'update') {
      this.submitBtn.setAttribute('disabled', 'true');
    }
  }

  getElement(): HTMLElement {
    return this.element;
  }
}
