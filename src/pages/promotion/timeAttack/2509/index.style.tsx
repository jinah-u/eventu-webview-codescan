import { styled } from '@mui/material';
import { FixedTopContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')(({ theme }) => ({
  maxHeight: '100dvh',
  overflowY: 'scroll',
  background: 'linear-gradient(180deg, #010A1A 0%, #011A43 49.52%, #191923 100%)',
  display: 'flex',
  justifyContent: 'center',
}));

export const SubContainer = styled('div')({
  maxHeight: '100dvh',
  width: '760px',
});

export const FixedTop = styled(FixedTopContainer)(({ theme }) => ({
  padding: '10px 20px !important',
  display: 'inline-block',
  width: 'auto',
  maxWidth: 'auto',
}));
