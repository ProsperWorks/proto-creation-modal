'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function (defaults) {
  const app = new EmberApp(defaults, {
    sassOptions: {
      extension: 'scss',
    },

    svgJar: {
      strategy: 'inline',
      sourceDirs: ['app/icons'],
      inline: {
        idGen: (filepath) =>
          filepath
            .replace(/\.svg$/i, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
      },
    },
  });

  return app.toTree();
};
