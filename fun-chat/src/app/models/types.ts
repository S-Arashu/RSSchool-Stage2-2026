export interface User {
  login: string;
  isLogined: boolean;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
  status: MessageStatus;
}

export interface MessageStatus {
  isDelivered: boolean;
  isReaded: boolean;
  isEdited: boolean;
}

export interface UserStatus {
  login: string;
  isLogined: boolean;
}

export interface UserOnlineStatus {
  login: string;
  isOnline: boolean;
}

export enum WSMessageType {
  USER_LOGIN = 'USER_LOGIN',
  USER_LOGOUT = 'USER_LOGOUT',
  USER_ACTIVE = 'USER_ACTIVE',
  USER_INACTIVE = 'USER_INACTIVE',
  USER_EXTERNAL_LOGIN = 'USER_EXTERNAL_LOGIN',
  USER_EXTERNAL_LOGOUT = 'USER_EXTERNAL_LOGOUT',
  MSG_SEND = 'MSG_SEND',
  MSG_FROM_USER = 'MSG_FROM_USER',
  MSG_DELIVER = 'MSG_DELIVER',
  MSG_READ = 'MSG_READ',
  MSG_DELETE = 'MSG_DELETE',
  MSG_EDIT = 'MSG_EDIT',
}

export interface WSMessage<T = unknown> {
  id: string | null;
  type: WSMessageType;
  payload: T | null;
}

export interface AuthPayload {
  user: User;
}

export interface ErrorPayload {
  error: string;
}

export interface LoginCredentials {
  login: string;
  password: string;
}

export interface LoginData {
  user: LoginCredentials;
}

export enum AppRoute {
  LOGIN = '/login',
  MAIN = '/main',
  ABOUT = '/about',
}
