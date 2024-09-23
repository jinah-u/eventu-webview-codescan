import { styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedBottomContainer';

export const Container = styled('div')``;

export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 64px;
`;
export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
