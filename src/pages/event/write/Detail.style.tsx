import { Container, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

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
    margin: 20px;
  }
  & > *:first-of-type {
    margin: 20px;
  }
`;

export const Lifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => 84 + (extraHeight ?? 0)}px;
`;

export const FooterContainer = styled(FixedBottomContainer)`
  background-color: ${({ theme }) => theme.palette.white.main};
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
