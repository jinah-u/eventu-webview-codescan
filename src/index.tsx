import React from 'react';
import ReactDOM from 'react-dom/client';
import App from 'App';
import { QueryClientProvider } from '@tanstack/react-query';
import eventUQueryClient from 'queries/eventUQueryClient';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { dateTimeUtils } from 'utils';
import { CssBaseline } from '@mui/material';
dateTimeUtils.init();
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <QueryClientProvider client={eventUQueryClient}>
      <CssBaseline />
      <App />
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
  </React.StrictMode>,
);
