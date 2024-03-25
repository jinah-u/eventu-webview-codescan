import { RouterProvider } from 'react-router-dom';
import router from './router/rootRouter';
import { CssBaseline, ThemeProvider } from '@mui/material';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/700.css';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/500.css';
import '@fontsource/noto-sans-kr/700.css';
import eventUTheme from './styles/eventUTheme';

function App() {
  return (
    <>
      <CssBaseline />
      <ThemeProvider theme={eventUTheme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </>
  );
}

export default App;
