import { Container, Snackbar, styled } from '@mui/material';
import { useReceiveMessage } from 'hooks';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 360,
  padding: 0,
}));
const RootLayout = () => {
  const service = new PostMessageService();
  const { onClose, open: snackbar, message: snackbarMsg } = snackbarStore();

  let location = useLocation();
  useReceiveMessage();
  useEffect(() => {
    const webViewHeight = Math.max(document.body.offsetHeight, document.body.scrollHeight);
    service.postMessage({ type: 'init', payload: { webViewHeight } });
  }, [location]);

  const { fetchCodes: fetchEventCodes } = eventStore();
  useEffect(() => {
    fetchEventCodes();
  }, []);

  return (
    <RootLayoutContainer>
      <Outlet />
      <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />
    </RootLayoutContainer>
  );
};
export default RootLayout;
