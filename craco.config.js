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
        sourcemaps: {
          // 기본적으로 항상 소스맵은 업로드되도록 설정
          assets: '**/*.map', // 소스맵 파일
          // 프로덕션 환경에서만 소스맵 파일 삭제
          ...(process.env.REACT_APP_REST_ENV === 'PROD' && {
            filesToDeleteAfterUpload: '**/*.map',
          }),
        },
      }),
    ],
  },
};
