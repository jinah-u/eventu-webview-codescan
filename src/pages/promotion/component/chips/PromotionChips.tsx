import { styled } from '@mui/material';

const BaseChip = styled('span')(() => ({
  borderRadius: 20,
  maxHeight: 32,
  verticalAlign: 'middle',
}));

export const YellowChip = styled(BaseChip)(({ theme }) => ({
  ...theme.typography.body1B,
  fontFamily: 'Gmarket Sans TTF',
  backgroundColor: '#FFF582',
  color: theme.palette.black90.main,
  padding: '11px 14px',
}));

export const RedChip = styled(BaseChip)(({ theme }) => ({
  ...theme.typography.heading3B,
  fontFamily: 'Gmarket Sans TTF',
  backgroundColor: theme.palette.red.main,
  color: theme.palette.white.main,
  padding: '9px 10px',
}));

export const PurpleChip = styled(BaseChip)(({ theme }) => ({
  ...theme.typography.body3B,
  fontFamily: 'Gmarket Sans TTF',
  backgroundColor: theme.palette.brand50.main,
  color: theme.palette.white.main,
  padding: '6px 8px',
  position: 'absolute',
  top: 10,
  right: 10,
}));

export const TransparentChip = styled(BaseChip)(({ theme }) => ({
  ...theme.typography.body3B,
  fontFamily: 'Gmarket Sans TTF',
  backgroundColor: theme.palette.black90.main,
  color: theme.palette.white.main,
  opacity: 0.6,
  padding: '4px 8px',
  position: 'absolute',
  bottom: 10,
  left: 10,
}));
