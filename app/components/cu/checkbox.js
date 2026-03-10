import Component from '@glimmer/component';
import { action } from '@ember/object';

export default class CuCheckboxComponent extends Component {
  @action
  handleChange(event) {
    if (this.args.onChange) {
      this.args.onChange(event.target.checked);
    }
  }
}
