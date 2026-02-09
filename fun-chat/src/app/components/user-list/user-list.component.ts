import { type UserStatus } from '../../models/types';
import { StateManager } from '../../state/state.manager';
import { DOMHelper } from '../../utils/helpers';
import './user-list.styles.css';

export class UserListComponent {
  private container: HTMLElement;
  private stateManager: StateManager;
  private onUserSelect: (userLogin: string) => void;

  private searchInput!: HTMLInputElement;
  private userListContainer!: HTMLElement;
  private users: UserStatus[] = [];
  private filteredUsers: UserStatus[] = [];

  constructor(
    container: HTMLElement,
    stateManager: StateManager,
    onUserSelect: (userLogin: string) => void
  ) {
    this.container = container;
    this.stateManager = stateManager;
    this.onUserSelect = onUserSelect;
  }

  render(): void {
    DOMHelper.clearChildren(this.container);

    const sidebar = DOMHelper.createElement('aside', 'user-list-sidebar');

    const header = this.createHeader();
    const search = this.createSearchInput();
    this.userListContainer = DOMHelper.createElement('div', 'users-container');

    sidebar.append(header, search, this.userListContainer);
    this.container.appendChild(sidebar);

    this.updateUserList();
  }

  private createHeader(): HTMLElement {
    const header = DOMHelper.createElement('div', 'sidebar-header');
    const title = DOMHelper.createElement('h2', 'sidebar-title', 'Users');

    header.appendChild(title);
    return header;
  }

  private createSearchInput(): HTMLElement {
    const searchContainer = DOMHelper.createElement('div', 'search-container');

    this.searchInput = DOMHelper.createElement('input', 'search-input');
    this.searchInput.type = 'text';
    this.searchInput.placeholder = 'Search users...';

    this.searchInput.addEventListener('input', () => {
      this.handleSearch();
    });

    searchContainer.appendChild(this.searchInput);
    return searchContainer;
  }

  private handleSearch(): void {
    const query = this.searchInput.value.toLowerCase().trim();

    if (query === '') {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter((user) => user.login.toLowerCase().includes(query));
    }

    this.renderUsers();
  }

  updateUserList(): void {
    this.users = this.stateManager.getUsers();
    this.filteredUsers = [...this.users];
    this.renderUsers();
  }

  private renderUsers(): void {
    DOMHelper.clearChildren(this.userListContainer);

    if (this.filteredUsers.length === 0) {
      const emptyMessage = DOMHelper.createElement(
        'div',
        'empty-message',
        this.searchInput.value ? 'No users found' : 'No users online'
      );
      this.userListContainer.appendChild(emptyMessage);
      return;
    }

    this.filteredUsers.forEach((user) => {
      const userItem = this.createUserItem(user);
      this.userListContainer.appendChild(userItem);
    });
  }

  private createUserItem(user: UserStatus): HTMLElement {
    const item = DOMHelper.createElement('div', 'user-item');
    item.setAttribute('data-login', user.login);

    const avatar = this.createAvatar(user.login);
    const info = this.createUserInfo(user);
    const unreadBadge = this.createUnreadBadge(user.login);

    item.append(avatar, info, unreadBadge);

    item.addEventListener('click', () => {
      this.handleUserSelect(user.login);
    });

    const selectedUser = this.stateManager.getSelectedUser();
    if (selectedUser === user.login) {
      item.classList.add('selected');
    }

    return item;
  }

  private createAvatar(login: string): HTMLElement {
    const avatar = DOMHelper.createElement('div', 'user-avatar');
    const initial = login.charAt(0).toUpperCase();
    avatar.textContent = initial;
    return avatar;
  }

  private createUserInfo(user: UserStatus): HTMLElement {
    const info = DOMHelper.createElement('div', 'user-info');

    const name = DOMHelper.createElement('div', 'user-name', user.login);
    const status = DOMHelper.createElement('div', 'user-status');

    const statusDot = DOMHelper.createElement('span', 'status-dot');
    if (user.isOnline) {
      statusDot.classList.add('online');
    }

    const statusText = DOMHelper.createElement(
      'span',
      'status-text',
      user.isOnline ? 'Online' : 'Offline'
    );

    status.append(statusDot, statusText);
    info.append(name, status);

    return info;
  }

  private createUnreadBadge(userLogin: string): HTMLElement {
    const badge = DOMHelper.createElement('div', 'unread-badge');
    const count = this.stateManager.getUnreadCount(userLogin);

    if (count > 0) {
      badge.textContent = count > 99 ? '99+' : count.toString();
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }

    return badge;
  }

  private handleUserSelect(userLogin: string): void {
    this.userListContainer.querySelectorAll('.user-item').forEach((item) => {
      item.classList.remove('selected');
    });

    const selectedItem = this.userListContainer.querySelector(`[data-login="${userLogin}"]`);
    selectedItem?.classList.add('selected');

    this.onUserSelect(userLogin);
  }

  // destroy(): void {
  // }
}
