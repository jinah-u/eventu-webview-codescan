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
import './styles/global.css';
import { eventUTheme } from 'styles';

import { useEffect } from 'react';
import { PostMessageService } from './services';

const eventTarget = new EventTarget();
window.eventTarget = eventTarget;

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
