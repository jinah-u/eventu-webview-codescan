import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    padding: '30px 0 20px 0',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '30px 20px 20px 20px',
  },
  background: 'linear-gradient(180deg, rgba(0, 69, 225, 1) 0%, rgba(0, 54, 177, 1) 100%)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
}));

export const Title = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
  lineHeight: 1.8,
}));

export const Card = styled('div')(({ theme }) => ({
  position: 'relative',
  padding: 20,
  borderRadius: 20,
  backgroundColor: theme.palette.white.main,
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  gap: 9,
}));

export const GiftCard = styled('div')(({ theme }) => ({
  position: 'relative',
  height: 150,
  borderRadius: 16,
  backgroundColor: theme.palette.black4.main,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

export const CardCover = styled('div')(({ theme }) => ({
  ...theme.typography.heading3B,
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  backgroundColor: `rgba(0, 0, 0, 0.7)`,
  color: theme.palette.white.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
}));

export const GiftImage = styled('img')(() => ({
  width: 202,
  height: 95,
}));

export const GiftText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black90.main,
}));

export const GiftTextHighlight = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  color: '#FFF582',
}));

export const StatTop = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 20px',
  backgroundColor: theme.palette.white.main,
  borderRadius: '20px 20px 0 0',
}));

export const StatBottom = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 20px',
  backgroundColor: theme.palette.black6.main,
  borderRadius: '0 0 20px 20px',
}));

export const CouponIcon = styled('img')({
  width: 20,
  height: 12,
  verticalAlign: 'middle',
});

export const StatTopTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
}));

export const StatBottomTitle = styled('span')(({ theme }) => ({
  ...theme.typography.body3M,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black60.main,
}));
