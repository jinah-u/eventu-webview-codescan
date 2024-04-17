import { Container, styled } from '@mui/material';
import { Outlet } from 'react-router-dom';
const RootLayoutContainer = styled(Container)(() => ({
  minWidth: 360,
  padding: 0,
  // backgroundColor: theme.palette.black2.main,
}));
const RootLayout = () => {
  return (
    <RootLayoutContainer>
      <Outlet />
    </RootLayoutContainer>
  );
};
export default RootLayout;
