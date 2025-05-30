// eslint-disable-next-line @typescript-eslint/no-require-imports
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');

module.exports = {
  webpack: {
    plugins: [
      sentryWebpackPlugin({
        org: process.env.REACT_APP_SENTRY_ORG,
        project: process.env.REACT_APP_SENTRY_PROJECT,
        authToken: process.env.REACT_APP_SENTRY_AUTH_TOKEN,
        release: {
          name: process.env.REACT_APP_SENTRY_RELEASE,
        },
        sourcemaps: {
          assets: './build/static/js/**',
          filesToDeleteAfterUpload:
            process.env.REACT_APP_REST_ENV !== 'DEV' ? './build/static/js/**/*.map' : [],
        },
      }),
    ],
  },
};
