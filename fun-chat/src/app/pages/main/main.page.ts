import { type User, WSMessageType, type Message, type UserStatus } from '../../models/types';
import { StateManager } from '../../state/state.manager';
import { WebSocketService } from '../../api/websocket.service';
import { DOMHelper } from '../../utils/helpers';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { UserListComponent } from '../../components/user-list/user-list.component';
import { ChatComponent } from '../../components/chat/chat.component';
import './main.styles.css';

export class MainPage {
  private container: HTMLElement;
  private stateManager: StateManager;
  private wsService: WebSocketService;
  private currentUser: User;
  private onLogout: () => void;

  private headerComponent!: HeaderComponent;
  private footerComponent!: FooterComponent;
  private userListComponent!: UserListComponent;
  private chatComponent!: ChatComponent;

  constructor(
    container: HTMLElement,
    stateManager: StateManager,
    wsService: WebSocketService,
    currentUser: User,
    onLogout: () => void
  ) {
    this.container = container;
    this.stateManager = stateManager;
    this.wsService = wsService;
    this.currentUser = currentUser;
    this.onLogout = onLogout;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const mainPage = DOMHelper.createElement('div', 'main-page');

    const headerContainer = DOMHelper.createElement('div', 'header-container');
    const contentContainer = DOMHelper.createElement('div', 'content-container');
    const footerContainer = DOMHelper.createElement('div', 'footer-container');

    const sidebarContainer = DOMHelper.createElement('div', 'sidebar-container');
    const chatContainer = DOMHelper.createElement('div', 'chat-container');

    contentContainer.append(sidebarContainer, chatContainer);
    mainPage.append(headerContainer, contentContainer, footerContainer);
    this.container.appendChild(mainPage);

    this.initializeComponents(headerContainer, sidebarContainer, chatContainer, footerContainer);
    this.setupWebSocketHandlers();
    this.requestInitialData();
  }

  private initializeComponents(
    headerContainer: HTMLElement,
    sidebarContainer: HTMLElement,
    chatContainer: HTMLElement,
    footerContainer: HTMLElement
  ): void {
    this.headerComponent = new HeaderComponent(
      headerContainer,
      this.currentUser,
      this.wsService,
      this.onLogout
    );
    this.headerComponent.render();

    this.userListComponent = new UserListComponent(
      sidebarContainer,
      this.stateManager,
      (userLogin) => this.handleUserSelect(userLogin)
    );
    this.userListComponent.render();

    this.chatComponent = new ChatComponent(
      chatContainer,
      this.stateManager,
      this.wsService,
      this.currentUser
    );
    this.chatComponent.render();

    this.footerComponent = new FooterComponent(footerContainer);
    this.footerComponent.render();
  }

  private setupWebSocketHandlers(): void {
    this.wsService.on<Message>(WSMessageType.MSG_FROM_USER, (message) => {
      this.handleIncomingMessage(message);
    });

    this.wsService.on<Message>(WSMessageType.MSG_DELIVER, (message) => {
      this.stateManager.updateMessage(message);
      this.chatComponent.updateChatView();
    });

    this.wsService.on<Message>(WSMessageType.MSG_READ, (message) => {
      this.stateManager.updateMessage(message);
      this.chatComponent.updateChatView();
    });

    this.wsService.on<{ id: string }>(WSMessageType.MSG_DELETE, (payload) => {
      this.stateManager.deleteMessage(payload.id);
      this.chatComponent.updateChatView();
      this.userListComponent.updateUserList();
    });

    this.wsService.on<Message>(WSMessageType.MSG_EDIT, (message) => {
      this.stateManager.updateMessage(message);
      this.chatComponent.updateChatView();
    });

    this.wsService.on<UserStatus>(WSMessageType.USER_ACTIVE, (userStatus) => {
      this.stateManager.updateUserStatus(userStatus);
      this.userListComponent.updateUserList();
      this.chatComponent.updateChatView();
    });

    this.wsService.on<UserStatus>(WSMessageType.USER_INACTIVE, (userStatus) => {
      this.stateManager.updateUserStatus(userStatus);
      this.userListComponent.updateUserList();
      this.chatComponent.updateChatView();
    });

    this.wsService.on<UserStatus>(WSMessageType.USER_EXTERNAL_LOGIN, (userStatus) => {
      this.stateManager.updateUserStatus(userStatus);
      this.userListComponent.updateUserList();
    });

    this.wsService.on<UserStatus>(WSMessageType.USER_EXTERNAL_LOGOUT, (userStatus) => {
      this.stateManager.updateUserStatus(userStatus);
      this.userListComponent.updateUserList();
    });
  }

  private requestInitialData(): void {
    this.wsService.send({
      id: null,
      type: WSMessageType.USER_ACTIVE,
      payload: null,
    });

    this.wsService.send({
      id: null,
      type: WSMessageType.USER_INACTIVE,
      payload: null,
    });
  }

  private handleIncomingMessage(message: Message): void {
    this.stateManager.addMessage(message);

    const selectedUser = this.stateManager.getSelectedUser();
    const messagePartner = message.from === this.currentUser.login ? message.to : message.from;

    this.userListComponent.updateUserList();

    if (selectedUser === messagePartner) {
      this.chatComponent.handleNewMessage();

      setTimeout(() => {
        const messagesContainer = this.container.querySelector('.messages-container');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
    }
  }

  private handleUserSelect(userLogin: string): void {
    this.stateManager.setSelectedUser(userLogin);
    this.chatComponent.updateChatView();
    this.userListComponent.updateUserList();
  }

  destroy(): void {
    this.headerComponent.destroy();
    this.footerComponent.destroy();
    this.userListComponent.destroy();
    this.chatComponent.destroy();

    this.wsService.off(WSMessageType.MSG_FROM_USER);
    this.wsService.off(WSMessageType.MSG_DELIVER);
    this.wsService.off(WSMessageType.MSG_READ);
    this.wsService.off(WSMessageType.MSG_DELETE);
    this.wsService.off(WSMessageType.MSG_EDIT);
    this.wsService.off(WSMessageType.USER_ACTIVE);
    this.wsService.off(WSMessageType.USER_INACTIVE);
    this.wsService.off(WSMessageType.USER_EXTERNAL_LOGIN);
    this.wsService.off(WSMessageType.USER_EXTERNAL_LOGOUT);
  }
}
