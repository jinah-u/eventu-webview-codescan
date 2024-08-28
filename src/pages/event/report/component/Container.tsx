import { Paper, styled } from '@mui/material';

export const Page = styled('div')`
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.black2.main};
`;

export const Content = styled('div')`
  height: calc(100dvh - (8px + 72px));
  overflow-y: scroll;
  padding: 20px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Footer = styled('div')`
  padding: 4px 20px 20px 20px;
  height: 56px;
`;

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
