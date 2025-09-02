import { styled } from '@mui/material';

export const Container = styled('div')<{ background: string }>(({ background, theme }) => ({
  display: 'flex',
  padding: '0 14px',
  justifyContent: 'space-between',
  alignItems: 'center',
  background,
  width: '100%',
  [theme.breakpoints.down(320 + 1)]: {
    padding: 0,
  },
}));

export const Icon = styled('img')({
  width: 73,
  height: 96,
});

export const Button = styled('img')<{ isChallengePeriod: boolean }>(({ isChallengePeriod }) => ({
  cursor: isChallengePeriod ? 'pointer' : 'auto',
  width: 81,
  height: 43,
  flexShrink: 0,
}));

export const LabelWrapper = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  paddingLeft: 12,
  paddingRight: 8,
});

export const TitleLabel = styled('span')<{ color?: string }>(({ color, theme }) => ({
  ...theme.typography.subHeading,
  color: color ?? theme.palette.white.main,
  fontFamily: 'DNFBitBitv2 TTF',
  lineHeight: '20px',
  letterSpacing: '-0.72px',
}));

export const SubTitleLabel = styled('span')(({ theme }) => ({
  ...theme.typography.body3M,
  color: '#CECECE',
  lineHeight: '20px',
  letterSpacing: '-0.48px',
}));
