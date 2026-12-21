const { withAppBuildGradle } = require('expo/config-plugins');

/**
 * Split the release APK per ABI. The universal build bundles four native
 * toolchains and lands over the 50 MB Telegram Bot API upload limit; separate
 * arm64-v8a and armeabi-v7a builds are small enough to send as chat documents.
 */
const SPLITS = `
    splits {
        abi {
            enable true
            reset()
            include 'arm64-v8a', 'armeabi-v7a'
            universalApk false
        }
    }
`;

function patch(contents) {
  if (contents.includes('splits {')) return contents;

  const anchor = /\n\s*buildTypes\s*\{/;
  if (!anchor.test(contents)) {
    throw new Error('withAbiSplit: no buildTypes block in app/build.gradle');
  }
  return contents.replace(anchor, (m) => `${SPLITS}\n${m}`);
}

/** @type {import('expo/config-plugins').ConfigPlugin} */
const withAbiSplit = (config) =>
  withAppBuildGradle(config, (cfg) => {
    if (cfg.modResults.language !== 'groovy') {
      throw new Error('withAbiSplit: expected a Groovy build.gradle');
    }
    cfg.modResults.contents = patch(cfg.modResults.contents);
    return cfg;
  });

module.exports = withAbiSplit;
module.exports.patch = patch;
