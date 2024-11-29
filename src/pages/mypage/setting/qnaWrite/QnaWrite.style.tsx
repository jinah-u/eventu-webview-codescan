import { Container as MuiContainer, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Container = styled(MuiContainer)``;
export const ContentContainer = styled('div')`
  min-height: 100dvh;
  padding: 20px;
  padding-bottom: 84px;
`;
export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));

export const Lifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => extraHeight ?? 0}px;
`;
