import { Container, styled } from '@mui/material';

export const ApplyUrlPageContainer = styled(Container)`
  min-height: 100dvh;
  padding: 20px 20px 0 20px !important;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const FormPageContainer = styled(Container)`
  min-height: 100dvh;
  padding: 20px 20px 0 20px !important;
  background: ${({ theme }) => theme.palette.black2.main};
`;
export const FormContentContainer = styled(Container)`
  height: calc(100dvh - 20px - 8px - 56px);
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
`;
export const ApplyPlatformInputContainer = styled(Container)`
  display: flex;
  gap: 8px;
  white-space: nowrap;
  overflow-x: scroll;

  &::-webkit-scrollbar {
    display: none;
  }
`;
export const FooterContainer = styled(Container)`
  margin: 4px 0;
  height: 56px;
`;
