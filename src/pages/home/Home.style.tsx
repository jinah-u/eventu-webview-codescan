import { Container, Stack, styled } from '@mui/material';

export const HomeContainer = styled(Container)(({ theme }) => ({
  padding: 0,
  background: theme.palette.black2.main,
}));

export const HomeContentContainer = styled('div')`
  display: flex;
  flex-direction: column;
  & > * {
    padding: 32px 20px;
  }
  & > * + * {
    border-top: 8px solid ${({ theme }) => theme.palette.black6.main};
  }

  margin-top: 4px;
  margin-bottom: calc(70px - 32px);
`;

export const HomeStack = styled(Stack)(() => ({}));
