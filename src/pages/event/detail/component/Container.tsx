import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  position: relative;
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const ContentContainer = styled(Container)`
  height: calc(100dvh - (8px + 56px));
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
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};

  & > *:nth-of-type(n + 1) {
    width: 100%;
    flex-grow: 1;
  }
`;
