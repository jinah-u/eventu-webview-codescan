// eslint-disable-next-line @typescript-eslint/no-require-imports
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const packageJson = require('./package.json');

module.exports = {
  webpack: {
    plugins: [
      sentryWebpackPlugin({
        org: process.env.REACT_APP_SENTRY_ORG,
        project: process.env.REACT_APP_SENTRY_PROJECT,
        authToken: process.env.REACT_APP_SENTRY_AUTH_TOKEN,
        release: {
          name: packageJson.version,
        },
        sourcemaps: {
          assets: './build/static/js/**',
          filesToDeleteAfterUpload: './build/static/js/**/*.map',
        },
      }),
    ],
  },
};
