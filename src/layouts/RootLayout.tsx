import { Container, Snackbar, styled } from '@mui/material';
import { useReceiveMessage } from 'hooks';
import { Outlet } from 'react-router-dom';
import { MessageService } from 'services';
import { snackbarStore } from 'stores';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 360,
  padding: 0,
  // backgroundColor: theme.palette.black2.main,
}));
const RootLayout = () => {
  const service = new MessageService();
  useReceiveMessage(service);
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  return (
    <RootLayoutContainer>
      <Outlet />
      <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />
    </RootLayoutContainer>
  );
};
export default RootLayout;
