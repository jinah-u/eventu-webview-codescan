import React from 'react';
import ReactDOM from 'react-dom/client';
import App from 'App';
import { QueryClientProvider } from '@tanstack/react-query';
import eventUQueryClient from 'queries/eventUQueryClient';
import { dateTimeUtils } from 'utils';
import { CssBaseline } from '@mui/material';
dateTimeUtils.init();
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <QueryClientProvider client={eventUQueryClient}>
      <CssBaseline />
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
);
