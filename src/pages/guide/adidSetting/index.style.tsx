import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({ margin: '40px 20px 0px 20px' }));

export const Image = styled('img')(({ theme }) => ({
  width: '100%',
  maxWidth: '100%',
  height: 'auto',
}));
