import { RouterProvider } from 'react-router-dom';
import { router } from 'router';
import { ThemeProvider } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/700.css';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/500.css';
import '@fontsource/noto-sans-kr/700.css';
import 'swiper/css';
import { eventUTheme } from 'styles';

import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import FallbackError from 'pages/FallbackError';
import { ErrorBoundary } from 'react-error-boundary';
function App() {
  const { reset } = useQueryErrorResetBoundary();
  return (
    <ErrorBoundary onReset={reset} fallbackRender={FallbackError}>
      <ThemeProvider theme={eventUTheme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
