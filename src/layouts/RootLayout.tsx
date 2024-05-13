import { Container, styled } from '@mui/material';
import { useReceiveMessage } from 'hooks';
import { Outlet } from 'react-router-dom';
import { MessageService } from 'services';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 360,
  padding: 0,
  // backgroundColor: theme.palette.black2.main,
}));
const RootLayout = () => {
  const service = new MessageService();
  useReceiveMessage(service);
  return (
    <RootLayoutContainer>
      <Outlet />
    </RootLayoutContainer>
  );
};
export default RootLayout;
