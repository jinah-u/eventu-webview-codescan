import { Container, styled } from '@mui/material';

export const FixedBottomContainer = styled(Container)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  padding: '4px 20px 20px 20px !important',
  width: '100%',
  maxWidth: theme.breakpoints.values.md,
  [theme.breakpoints.up('lg')]: {
    maxWidth: theme.breakpoints.values.lg,
  },
}));
