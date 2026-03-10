import Component from '@glimmer/component';
import { action } from '@ember/object';

export default class CuTagComponent extends Component {
  @action
  handleDismiss() {
    this.args.onDismiss?.();
  }
}
