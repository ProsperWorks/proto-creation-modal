import EmberRouter from '@ember/routing/router';
import config from 'copper-design-sandbox/config/environment';

export default class Router extends EmberRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  // Main index — prototype sandbox for designers
  this.route('index', { path: '/' });

  // Design system microsite
  this.route('design-system', function () {
    this.route('index', { path: '/' });
    this.route('colors');
    this.route('typography');
    this.route('spacing');
    this.route('shadows');
    this.route('icons');
    this.route('components', function () {
      this.route('index', { path: '/' });
      this.route('buttons');
      this.route('tags');
      this.route('forms');
      this.route('avatars');
      this.route('cards');
      this.route('tables');
      this.route('navigation');
      this.route('overlays');
    });
  });
});
