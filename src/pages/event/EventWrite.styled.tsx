import { Container, styled } from '@mui/material';

export const EventWritePageContainer = styled(Container)(({ theme }) => ({
  height: '100vh',
  padding: '20px 20px 0 20px !important',
  background: theme.palette.black2.main,
}));

export const EventWriteForm = styled('form')(({ theme }) => ({
  height: 'calc(100vh - 20px - 8px - 56px)',
  overflowY: 'scroll',
  '& > *': {
    marginBottom: 12,
  },
}));

export const SubmitButtonContainer = styled(Container)(({ theme }) => ({
  margin: '4px 0',
  height: '56px',
}));
