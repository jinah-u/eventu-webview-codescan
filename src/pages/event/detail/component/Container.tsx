import { Container, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const PageContainer = styled(Container)`
  background: ${({ theme }) => theme.palette.white.main};
`;

export const ContentContainer = styled(Container)`
  margin-bottom: 76px;
`;
export const FooterContainer = styled(FixedBottomContainer)`
  display: flex;
  gap: 4px;
  padding: 8px 10px !important;
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.palette.black6.main};

  & > *:nth-of-type(n + 1) {
    width: 100%;
    flex-grow: 1;
  }
`;
