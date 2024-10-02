import { Container, styled } from '@mui/material';

const FixedContainer = styled(Container)(({ theme }) => ({
  position: 'fixed',
  width: '100%',
  maxWidth: theme.breakpoints.values.md,
  [theme.breakpoints.up('lg')]: {
    maxWidth: theme.breakpoints.values.lg,
  },
}));

export const FixedTopContainer = styled(FixedContainer)(({ theme }) => ({
  top: 0,
  padding: '20px 20px 4px 20px !important',
}));
export const FixedBottomContainer = styled(FixedContainer)(({ theme }) => ({
  bottom: 0,
  padding: '4px 20px 20px 20px !important',
}));
