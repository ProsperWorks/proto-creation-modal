import Component from '@glimmer/component';
import { action } from '@ember/object';

export default class CuPillComponent extends Component {
  @action
  handleDismiss() {
    this.args.onDismiss?.();
  }
}
