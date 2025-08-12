import { styled } from '@mui/material';
import { PropsWithChildren } from 'react';

const CoverStyle = styled('div')(({ theme }) => ({
  ...theme.typography.heading3B,
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  backgroundColor: `rgba(0, 0, 0, 0.7)`,
  color: theme.palette.white.main,
  borderRadius: 20,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
}));

const GiftCardCover = ({ children }: PropsWithChildren) => {
  return <CoverStyle>{children}</CoverStyle>;
};

export default GiftCardCover;
