import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  min-height: 100vh;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const ContentContainer = styled(Container)`
  height: calc(100vh - 20px - 8px - 56px);
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
export const FooterContainer = styled(Container)`
  margin: 4px 0;
  height: 56px;
`;
