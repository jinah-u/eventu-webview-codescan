import { Container as MuiConTainer, styled } from '@mui/material';

export const Container = styled('div')``;

export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 64px;
`;
export const FooterContainer = styled(MuiConTainer)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  width: '100%',
  backgroundColor: theme.palette.black2.main,
  padding: '4px 20px !important',
}));
