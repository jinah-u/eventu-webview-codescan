import { styled } from '@mui/material';

export const ReactiveContainer = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320)]: {
    padding: '10px 0px',
  },
  [theme.breakpoints.up(320)]: {
    padding: '10px 20px',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
}));
