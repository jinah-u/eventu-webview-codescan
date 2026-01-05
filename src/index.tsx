import { CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import App from 'App';
import eventUQueryClient from 'queries/eventUQueryClient';
import ReactDOM from 'react-dom/client';
import { dateTimeUtils } from 'utils';
import * as Sentry from '@sentry/react';
dateTimeUtils.init();

Sentry.init({
  environment: process.env.REACT_APP_REST_ENV,
  dsn: process.env.REACT_APP_SENTRY_DSN,
  enabled: process.env.REACT_APP_REST_ENV === 'PROD',
  integrations: [Sentry.browserTracingIntegration(), Sentry.browserProfilingIntegration()],
  profilesSampleRate: 1.0,
  tracesSampleRate: 1.0,
  release: process.env.REACT_APP_SENTRY_RELEASE,
});

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <QueryClientProvider client={eventUQueryClient}>
    <CssBaseline />
    <App />
  </QueryClientProvider>,
);
