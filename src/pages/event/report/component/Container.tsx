import { Container, Paper, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedBottomContainer';

export const Page = styled('div')`
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.black2.main};
`;

export const Content = styled('div')`
  overflow-y: scroll;
  padding: 20px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Footer = styled(FixedBottomContainer)``;

export const SelectionGroup = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
export const Selection = styled('div')``;

export const Board = styled(Paper)`
  padding: 20px;
  border-radius: 20px;
`;
