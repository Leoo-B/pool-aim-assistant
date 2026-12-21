// Entry point for this project's config plugins.
// Expo resolves `./app.plugin.js` from the `plugins` array in app.json.
const withOverlayPermissions = require('./plugins/withOverlayPermissions');
const withReleaseSigning = require('./plugins/withReleaseSigning');
const withAbiSplit = require('./plugins/withAbiSplit');

module.exports = (config) =>
  withAbiSplit(withReleaseSigning(withOverlayPermissions(config)));
