import { styled } from '@mui/material';
import { FixedTopContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')(({ theme }) => ({
  minHeight: '100dvh',
  overflowY: 'scroll',
  display: 'flex',
  justifySelf: 'center',
  overflowX: 'hidden',
  width: '100%',
  position: 'relative',
}));

export const BackgroundImg = styled('img')({
  position: 'absolute',
  top: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '884px',
  display: 'block',
});

export const FixedTop = styled(FixedTopContainer)(({ theme }) => ({
  padding: '10px 20px !important',
  display: 'inline-block',
  width: 'auto',
  maxWidth: 'auto',
}));

export const ButtonImg = styled('img')<{ top: number }>(({ top }) => ({
  position: 'absolute',
  top: `${top}px`,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '320px',
  cursor: 'pointer',
}));
