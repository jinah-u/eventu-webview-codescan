import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  backgroundColor: '#763AFE',
  paddingBottom: 74,
}));

export const Content = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    padding: '10px 0px',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '10px 20px',
  },
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
}));
