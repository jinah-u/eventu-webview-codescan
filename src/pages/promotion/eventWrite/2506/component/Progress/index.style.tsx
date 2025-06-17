import { styled } from '@mui/material';
import { eventUColor, EventUColorKey } from 'constants/colors';

export const Container = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  borderRadius: 40,
  backgroundColor: theme.palette.white.main,
  padding: 10,
}));

export const BrownCard = styled('div')(({ theme }) => ({
  backgroundColor: '#95541B',
  borderRadius: 30,
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  gap: 10,
}));

export const BrownCardChip = styled('span')(({ theme }) => ({
  ...theme.typography.descriptionM,
  backgroundColor: '#FFD9B8',
  padding: '6px 10px',
  borderRadius: 100,
  lineHeight: '100%',
}));

export const GrayCard = styled('div')<{ isUpper?: boolean }>(({ theme, isUpper }) => ({
  backgroundColor: theme.palette.black4.main,
  borderRadius: isUpper ? '30px 30px 0 0' : '0 0 30px 30px',
  padding: '20px 16px',
  display: 'flex',
  justifyContent: 'space-between',
}));

export const FontGmarket = styled('span')<{
  fontSize: number;
  fontWeight: number;
  colorKey: EventUColorKey;
}>(({ fontSize, fontWeight, colorKey }) => ({
  fontFamily: 'Gmarket Sans TTF',
  fontSize: fontSize,
  fontWeight: fontWeight,
  color: eventUColor[colorKey],
}));

export const DoneIcon = styled('img')({
  widtH: 16,
  height: 16,
});
