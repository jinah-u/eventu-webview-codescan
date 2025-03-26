import { RouterProvider } from 'react-router-dom';
import { router } from 'router';
import { ThemeProvider } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/700.css';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/500.css';
import '@fontsource/noto-sans-kr/700.css';
import 'swiper/css';
import 'swiper/css/autoplay';
import { eventUTheme } from 'styles';

import { useEffect } from 'react';
import { PostMessageService } from './services';

import * as Sentry from '@sentry/react';

const eventTarget = new EventTarget();
window.eventTarget = eventTarget;

console.log(' ,process.env.SENTRY_RELEASE , ', process.env.SENTRY_RELEASE);
Sentry.init({
  environment: process.env.REACT_APP_REST_ENV,
  dsn: process.env.REACT_APP_SENTRY_DSN,
  enabled: process.env.REACT_APP_REST_ENV === 'DEV',
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.browserProfilingIntegration(),
    Sentry.replayIntegration({
      blockAllMedia: false,
    }),
  ],
  replaysOnErrorSampleRate: 1.0,
  profilesSampleRate: 1.0,
  release: process.env.REACT_APP_SENTRY_RELEASE,
});

function App() {
  useEffect(() => {
    const postMessageService = new PostMessageService();
    window.originalOpen = window.open;
    if (postMessageService.isWebView) {
      window.open = (url?: string | URL | undefined): Window | null => {
        postMessageService.postMessage({ type: 'open-window', payload: { url } });
        return null;
      };
    }

    return () => {
      window.open = window.originalOpen;
    };
  }, []);

  return (
    <ThemeProvider theme={eventUTheme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
