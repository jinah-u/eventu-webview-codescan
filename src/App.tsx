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

import { useIsFetching, useQueryErrorResetBoundary } from '@tanstack/react-query';
import FallbackError from 'pages/FallbackError';
import { ErrorBoundary } from 'react-error-boundary';
import { useEffect } from 'react';
import { PostMessageService } from './services';

const eventTarget = new EventTarget();
window.eventTarget = eventTarget;

function App() {
  const postMessageService = new PostMessageService();

  const { reset } = useQueryErrorResetBoundary();
  useEffect(() => {
    window.originalOpen = window.open;
    if (postMessageService.isWebView) {
      window.open = (
        url?: string | URL | undefined,
        target?: string | undefined,
        features?: string | undefined,
      ): Window | null => {
        postMessageService.postMessage({ type: 'open-window', payload: { url } });
        return null;
      };
    }

    return () => {
      window.open = window.originalOpen;
    };
  }, []);

  const isFetching = useIsFetching();

  useEffect(() => {
    if (isFetching > 0) {
      postMessageService.postMessage({ type: 'loading', payload: { type: 'show' } });
    } else {
      postMessageService.postMessage({ type: 'loading', payload: { type: 'hide' } });
    }
  }, [isFetching]);

  useEffect(() => {
    /*const rootDiv = document.getElementById('root');
    if (window?.Platform?.os === 'ios' && !!rootDiv) {
      rootDiv.addEventListener('scroll', () => {
        if (rootDiv.scrollTop < 0) {
          !rootDiv.classList.contains('scroll-lock') && rootDiv.classList.add('scroll-lock');
          postMessageService.postMessage({ type: 'disable-scroll', payload: {} });
          window.eventTarget.addEventListener(
            'enable-scroll',
            () => {
              rootDiv.classList.contains('scroll-lock') && rootDiv.classList.remove('scroll-lock');
            },
            { once: true },
          );
        }
      });
    }*/
  }, []);
  return (
    <ErrorBoundary onReset={reset} fallbackRender={FallbackError}>
      <ThemeProvider theme={eventUTheme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
