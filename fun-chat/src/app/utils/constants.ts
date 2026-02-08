export const WS_SERVER_URL = 'ws://localhost:4000';

export const VALIDATION_RULES = {
  LOGIN_MIN_LENGTH: 3,
  LOGIN_MAX_LENGTH: 20,
  PASSWORD_MIN_LENGTH: 4,
  PASSWORD_MAX_LENGTH: 30,
} as const;

export const UI_MESSAGES = {
  NO_CHAT_SELECTED: 'Please select a user to start chatting',
  DIALOG_START: 'This is the beginning of your conversation',
  CONNECTION_LOST: 'Connection lost. Attempting to reconnect...',
  CONNECTION_RESTORED: 'Connection restored',
  NEW_MESSAGES_DIVIDER: 'New messages',
} as const;

export const ERROR_MESSAGES = {
  EMPTY_LOGIN: 'Login cannot be empty',
  EMPTY_PASSWORD: 'Password cannot be empty',
  LOGIN_TOO_SHORT: `Login must be at least ${VALIDATION_RULES.LOGIN_MIN_LENGTH} characters`,
  PASSWORD_TOO_SHORT: `Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters`,
  INVALID_CREDENTIALS: 'Invalid login or password',
} as const;

export const STORAGE_KEYS = {
  CURRENT_USER: 'fun-chat-user',
  AUTH_TOKEN: 'fun-chat-token',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
} as const;
