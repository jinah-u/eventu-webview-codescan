import { Stack as MuiStack, Divider as MuiDivider, styled } from '@mui/material';

export const Container = styled('div')`
  padding: 20px 0px;
`;
export const Stack = styled(MuiStack)`
  & > *:not(hr) {
    margin: 0 20px;
  }
`;
export const Divider = styled(MuiDivider)`
  margin: 20px 0;
`;
export const List = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
