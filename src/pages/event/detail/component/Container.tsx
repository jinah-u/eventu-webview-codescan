import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  min-height: 100vh;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const ContentContainer = styled(Container)`
  height: calc(100vh - (8px + 56px));
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
export const FooterContainer = styled('div')`
  padding: 4px;
  height: 56px;
  display: flex;
  gap: 4px;

  & > *:nth-of-type(n + 1) {
    width: 100%;
    flex-grow: 1;
  }
`;
