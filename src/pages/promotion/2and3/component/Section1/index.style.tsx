import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    padding: '30px 0 20px 0',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '30px 20px 20px 20px',
  },
  background: 'linear-gradient(0deg, rgba(58,29,117,1) 0%, rgba(16,2,37,1) 100%)',
}));

export const Title = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
}));

export const Card = styled('div')(({ theme }) => ({
  padding: 20,
  borderRadius: 20,
  backgroundColor: theme.palette.white.main,
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  gap: 9,
}));

export const GiftCard = styled('div')(({ theme }) => ({
  height: 150,
  borderRadius: 16,
  backgroundColor: theme.palette.black4.main,
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

export const GiftImage = styled('img')(() => ({
  width: 202,
  height: 95,
}));

export const GiftText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
}));
