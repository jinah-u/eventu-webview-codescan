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
          uploadLegacySourcemaps: {
            paths: ['./build/static/js'],
            urlPrefix: 'https://dev-webview.eventu.co.kr/static/js',
          },
        },
        sourcemaps: {
          assets: './build/static/js/**',
          // 프로덕션 환경에서만 소스맵 파일 삭제
          ...(process.env.REACT_APP_REST_ENV === 'PROD' && {
            filesToDeleteAfterUpload: './build/static/js/**/*.map',
          }),
        },
      }),
    ],
  },
};
