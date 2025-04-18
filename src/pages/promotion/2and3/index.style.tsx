import { styled } from '@mui/material';
import { FixedBottomContainer, FixedTopContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')(({ theme }) => ({
  paddingBottom: 74,
  maxHeight: '100dvh',
  overflowY: 'scroll',
}));

export const FixedTop = styled(FixedTopContainer)(({ theme }) => ({
  padding: '10px 20px !important',
}));

export const FixedBottom = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));
