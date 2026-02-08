import { VALIDATION_RULES, ERROR_MESSAGES } from './constants';

export interface ValidationResult {
  isValid: boolean;
  error: string;
}

export class LoginValidator {
  static validate(login: string): ValidationResult {
    const trimmedLogin = login.trim();

    if (trimmedLogin.length === 0) {
      return { isValid: false, error: ERROR_MESSAGES.EMPTY_LOGIN };
    }

    if (trimmedLogin.length < VALIDATION_RULES.LOGIN_MIN_LENGTH) {
      return { isValid: false, error: ERROR_MESSAGES.LOGIN_TOO_SHORT };
    }

    if (trimmedLogin.length > VALIDATION_RULES.LOGIN_MAX_LENGTH) {
      return {
        isValid: false,
        error: `Login must not exceed ${VALIDATION_RULES.LOGIN_MAX_LENGTH} characters`,
      };
    }

    const loginPattern = /^[\da-z_]+$/i;
    if (!loginPattern.test(trimmedLogin)) {
      return {
        isValid: false,
        error: 'Login can only contain letters, numbers, and underscores',
      };
    }

    return { isValid: true, error: '' };
  }
}

export class PasswordValidator {
  static validate(password: string): ValidationResult {
    if (password.length === 0) {
      return { isValid: false, error: ERROR_MESSAGES.EMPTY_PASSWORD };
    }

    if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
      return { isValid: false, error: ERROR_MESSAGES.PASSWORD_TOO_SHORT };
    }

    if (password.length > VALIDATION_RULES.PASSWORD_MAX_LENGTH) {
      return {
        isValid: false,
        error: `Password must not exceed ${VALIDATION_RULES.PASSWORD_MAX_LENGTH} characters`,
      };
    }

    const hasNumber = /\d/.test(password);
    if (!hasNumber) {
      return {
        isValid: false,
        error: 'Password must contain at least one number',
      };
    }

    return { isValid: true, error: '' };
  }
}
