import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));

export const Header = styled('div')(({ theme }) => ({
  padding: '40px 20px',
  backgroundColor: '#eee',
  ...theme.typography.body1B,
}));

export const Content = styled('div')(({ theme }) => ({
  backgroundColor: 'transparent',
  padding: '10px 20px',
}));
