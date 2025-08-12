import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { FixedBottomContainer, FixedTopContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')(({ theme }) => ({
  paddingBottom: 74,
  maxHeight: '100dvh',
  overflowY: 'scroll',
}));

export const FixedTop = styled(FixedTopContainer)(({ theme }) => ({
  padding: '10px 20px !important',
  display: 'inline-block',
  width: 'auto',
  maxWidth: 'auto',
}));

export const FixedBottom = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  borderTop: `1px solid ${theme.palette.black6.main}`,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

export const CustomEventUBtn = styled(EventUBtn)(({ theme }) => ({
  [theme.breakpoints.down(320 + 1)]: {
    fontSize: 14,
  },
}));
