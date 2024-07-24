import { Container as MuiContainer, styled } from '@mui/material';
import { EventUBtn } from 'components';

export const Container = styled(MuiContainer)``;
export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 64px;
`;
export const FooterContainer = styled(Container)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  width: '100%',
  backgroundColor: theme.palette.black2.main,
  padding: '4px 20px !important',
}));

export const BottomButton = styled(EventUBtn)`
  width: 100%;
`;
