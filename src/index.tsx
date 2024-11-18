import { CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import App from 'App';
import eventUQueryClient from 'queries/eventUQueryClient';
import ReactDOM from 'react-dom/client';
import { dateTimeUtils } from 'utils';
dateTimeUtils.init();
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <QueryClientProvider client={eventUQueryClient}>
    <CssBaseline />
    <App />
  </QueryClientProvider>,
);
