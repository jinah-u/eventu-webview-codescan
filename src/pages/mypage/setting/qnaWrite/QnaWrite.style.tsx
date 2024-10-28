import { Container as MuiContainer, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Container = styled(MuiContainer)``;
export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 84px;
`;
export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
