// eslint-disable-next-line @typescript-eslint/no-require-imports
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');

module.exports = {
  webpack: {
    plugins: [
      sentryWebpackPlugin({
        org: process.env.REACT_APP_SENTRY_ORG,
        project: process.env.REACT_APP_SENTRY_PROJECT,
        authToken: process.env.REACT_APP_SENTRY_AUTH_TOKEN,
        release: process.env.REACT_APP_SENTRY_RELEASE,
        ...(process.env.REACT_APP_REST_ENV === 'PROD' && {
          sourcemaps: {
            filesToDeleteAfterUpload: '**/*.map',
          },
        }),
      }),
    ],
  },
};
