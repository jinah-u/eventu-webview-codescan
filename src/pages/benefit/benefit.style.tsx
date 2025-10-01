import { styled } from '@mui/material';
import background from 'assets/images/pages/benefit/mission_primary_bg.png';

export const Container = styled('div')(() => ({
  padding: '0 20px',
}));
export const PrimaryContainer = styled('div')({
  minHeight: 330,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  background: `center / cover no-repeat url(${background})`,
});
export const HeadBox = styled('div')(({ theme }) => ({
  margin: '20px 0 32px',
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  gap: 6,
}));

export const PrimaryInteractionContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  padding: 20,
  marginBottom: 10,
}));

export const HorizontalContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 4,
  padding: 10,
  marginBottom: 18,
}));
