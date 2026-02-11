import { type User, WSMessageType, type WSMessage } from '../../models/types';
import { DOMHelper } from '../../utils/helpers';
import { WebSocketService } from '../../api/websocket.service';
import './header.styles.css';

export class HeaderComponent {
  private container: HTMLElement;
  private currentUser: User;
  private wsService: WebSocketService;
  private onLogout: () => void;

  constructor(
    container: HTMLElement,
    currentUser: User,
    wsService: WebSocketService,
    onLogout: () => void
  ) {
    this.container = container;
    this.currentUser = currentUser;
    this.wsService = wsService;
    this.onLogout = onLogout;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const header = DOMHelper.createElement('header', 'chat-header');

    const logo = this.createLogo();
    const userInfo = this.createUserInfo();
    const logoutButton = this.createLogoutButton();

    header.append(logo, userInfo, logoutButton);
    this.container.appendChild(header);
  }

  private createLogo(): HTMLElement {
    const logo = DOMHelper.createElement('div', 'header-logo');
    const icon = DOMHelper.createElement('span', 'logo-icon', '💬');
    const text = DOMHelper.createElement('h1', 'logo-text', 'Fun Chat');

    logo.append(icon, text);
    return logo;
  }

  private createUserInfo(): HTMLElement {
    const userInfo = DOMHelper.createElement('div', 'header-user-info');
    const label = DOMHelper.createElement('span', 'user-label', 'Logged in as:');
    const username = DOMHelper.createElement('span', 'user-name', this.currentUser.login);

    userInfo.append(label, username);
    return userInfo;
  }

  private createLogoutButton(): HTMLElement {
    const button = DOMHelper.createElement('button', 'logout-button', 'Logout');

    button.addEventListener('click', () => {
      this.handleLogout();
    });

    return button;
  }

  private handleLogout(): void {
    const currentUser = this.currentUser;

    this.wsService.send({
      id: null,
      type: WSMessageType.USER_LOGOUT,
      payload: {
        user: {
          login: currentUser.login,
          password: '',
        },
      },
    });

    this.onLogout();
  }

  destroy(): void {}
}
