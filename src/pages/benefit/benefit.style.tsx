import { styled } from '@mui/material';

export const Container = styled('div')(({ theme }) => ({
  padding: '0 20px',
}));
export const HeadBox = styled('div')(({ theme }) => ({
  margin: '20px 0 32px',
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'center',
  gap: 6,
}));
export const PrimaryInteractionContainer = styled('div')(({ theme }) => ({
  background: theme.palette.black2.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12,
  padding: 20,
  marginBottom: 10,
}));
