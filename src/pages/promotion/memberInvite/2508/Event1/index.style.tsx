import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    padding: '30px 0 20px 0',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '30px 20px 20px 20px',
  },
  background: 'linear-gradient(180deg, #00010A 0%, #1F051F 100%)',
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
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

export const GiftCard = styled('div')(() => ({
  position: 'relative',
  height: 'auto',
  borderRadius: 16,
}));

export const GiftImage = styled('img')(() => ({
  width: '100%',
  height: 'auto',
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

export const Note = styled('span')(({ theme }) => ({
  ...theme.typography.body3M,
  color: theme.palette.white.main,
  opacity: 0.7,
}));

export const YellowUnderline = styled('span')(({ theme }) => ({
  textDecoration: 'underline',
  textDecorationColor: '#FFF582',
  textDecorationThickness: '2px',
  textUnderlineOffset: 6,
}));
