import { Container, styled } from '@mui/material';

export const PageContainer = styled(Container)`
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.black2.main};
`;

export const FormContentContainer = styled('div')`
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }

  & > * {
    margin: 0px 20px 12px 20px;
  }
  & > *:first-of-type {
    margin: 20px 20px 12px 20px;
  }
`;

export const Lifter = styled('div')`
  height: 64px;
`;

export const FooterContainer = styled(Container)`
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 80px;
  padding: 4px 20px 20px 20px !important;
  background-color: ${({ theme }) => theme.palette.black2.main};
`;

export const ApplyPlatformInputContainer = styled('div')`
  display: flex;
  gap: 8px;
  white-space: nowrap;
  overflow-x: scroll;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Guideline = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black90.main,
}));

export const GuidelineBlue = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.blue.main,
  textDecoration: 'underline',
}));
