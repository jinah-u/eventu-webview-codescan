import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const FormContentContainer = styled(Container)`
  height: calc(100dvh - 20px - 8px - 56px);
  padding: 0 20px !important;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
  text-align: center;
`;

export const FooterContainer = styled(Container)`
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 64px;
  padding: 4px 20px !important;
`;

export const Title = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
}));

export const Desc = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black80.main,
}));
