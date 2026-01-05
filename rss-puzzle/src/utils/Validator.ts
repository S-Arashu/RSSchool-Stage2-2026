const FIRST_NAME_MIN_LENGTH = 3;
const LAST_NAME_MIN_LENGTH = 4;

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class Validator {
  private static readonly ALLOWED_PATTERN = /^[A-Za-z-]+$/;

  private static readonly CAPITALIZED_PATTERN = /^[A-Z]/;

  public static validateFirstName(value: string): ValidationResult {
    return this.validate(value, FIRST_NAME_MIN_LENGTH, 'First name');
  }

  public static validateLastName(value: string): ValidationResult {
    return this.validate(value, LAST_NAME_MIN_LENGTH, 'Last name');
  }

  private static validate(value: string, minLength: number, fieldName: string): ValidationResult {
    if (!value.trim()) {
      return {
        isValid: false,
        error: `${fieldName} is required`,
      };
    }

    if (value.length < minLength) {
      return {
        isValid: false,
        error: `${fieldName} must be at least ${minLength} characters`,
      };
    }

    if (!this.ALLOWED_PATTERN.test(value)) {
      return {
        isValid: false,
        error: `${fieldName} must contain only English letters and hyphen`,
      };
    }

    if (!this.CAPITALIZED_PATTERN.test(value)) {
      return {
        isValid: false,
        error: `${fieldName} must start with a capital letter`,
      };
    }

    return { isValid: true };
  }
}
