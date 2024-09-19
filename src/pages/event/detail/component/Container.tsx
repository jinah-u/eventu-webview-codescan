import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  background: ${({ theme }) => theme.palette.white.main};
`;

export const ContentContainer = styled(Container)`
  margin-bottom: 76px;
`;
export const FooterContainer = styled('div')`
  display: flex;
  gap: 4px;
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 76px;
  padding: 8px 10px;
  background-color: ${({ theme }) => theme.palette.white.main};
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};

  & > *:nth-of-type(n + 1) {
    width: 100%;
    flex-grow: 1;
  }
`;
