import { Container, styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const PageContainer = styled(Container)`
  min-height: 100dvh;
  background: ${({ theme }) => theme.palette.white.main};
`;

export const FormContentContainer = styled(Container)`
  padding: 0 20px !important;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
  }
  text-align: center;
`;

export const FooterContainer = styled(FixedBottomContainer)`
  background-color: ${({ theme }) => theme.palette.white.main};
`;

export const Title = styled('span')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: theme.palette.black90.main,
}));

export const Desc = styled('span')(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette.black80.main,
}));

export const FieldWrapper = styled('div')(({ theme }) => ({
  marginTop: 22,
  textAlign: 'start',
}));
