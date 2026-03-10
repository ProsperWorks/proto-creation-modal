import Controller from '@ember/controller';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

export default class IndexController extends Controller {
  @tracked showAllDetails = false;

  // Full name (collapsed) → splits into first/last name (expanded)
  @tracked fullName = '';

  get firstName() {
    const parts = this.fullName.trim().split(/\s+/);
    return parts.length > 1 ? parts.slice(0, -1).join(' ') : this.fullName.trim();
  }

  get lastName() {
    const parts = this.fullName.trim().split(/\s+/);
    return parts.length > 1 ? parts[parts.length - 1] : '';
  }

  // Shared fields between collapsed and expanded states
  @tracked company = '';
  @tracked title = '';
  @tracked userCustomField = '';
  @tracked workWebsite = '';
  @tracked workEmail = '';
  @tracked workPhone = '';
  @tracked tags = '';

  @action
  toggleDetails() {
    this.showAllDetails = !this.showAllDetails;
  }

  @action
  updateField(fieldName, event) {
    this[fieldName] = event.target.value;
  }
}
