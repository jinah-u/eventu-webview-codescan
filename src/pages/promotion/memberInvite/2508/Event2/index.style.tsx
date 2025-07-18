import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    padding: '30px 0 20px 0',
  },
  [theme.breakpoints.up(320 + 1)]: {
    padding: '30px 20px 20px 20px',
  },
  background: 'linear-gradient(180deg, rgba(0, 54, 177, 1) 0%, rgba(0, 40, 129, 1) 100%);',
}));

export const Title = styled('span')(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
  lineHeight: 1.8,
}));

export const TitleUnderline = styled('span')(({ theme }) => ({
  textDecoration: 'underline',
  textUnderlinePosition: 'under',
}));

export const Card = styled('div')(({ theme }) => ({
  position: 'relative',
  padding: 20,
  borderRadius: 20,
  backgroundColor: theme.palette.white.main,
  display: 'flex',
  flexDirection: 'column',
  gap: 9,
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

export const GiftCard = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black4.main,
  position: 'relative',
  textAlign: 'center',
}));

export const GiftImage = styled('img')(() => ({
  width: '100%',
  height: 'auto',
}));

export const GiftText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.black90.main,
}));

export const FlagIcon = styled('img')`
  display: block;
  width: 17px;
  height: 17px;
`;

export const CheckpointText = styled('span')(({ theme }) => ({
  ...theme.typography.descriptionM,
  color: theme.palette.black90.main,
  marginTop: 5,
}));
