import Component from '@glimmer/component';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

const STORAGE_KEY = 'copper-theme';

export default class CuThemeToggleComponent extends Component {
  @tracked isDark = false;

  constructor(owner, args) {
    super(owner, args);
    const stored = localStorage.getItem(STORAGE_KEY);
    this.isDark = stored
      ? stored === 'dark'
      : document.documentElement.getAttribute('data-theme') === 'dark';
  }

  @action
  toggle() {
    this.isDark = !this.isDark;
    const theme = this.isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }
}
