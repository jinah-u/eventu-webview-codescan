import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { Home, DesignSystem, WebViewInterfaceTest, Search, Notification } from 'pages';
import eventRoute from './eventRoute';
import benefitRoute from './benefitRoute';
import mypageRoute from './mypageRoute';
import monthlyEventRoute from './monthlyEventRoute';
import Feed from '../pages/feed/Feed';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      eventRoute,
      benefitRoute,
      mypageRoute,
      monthlyEventRoute,
      { path: 'search', element: <Search /> },
      { path: 'design-system', element: <DesignSystem /> },
      { path: 'interface-test', element: <WebViewInterfaceTest /> },
      { path: 'notification', element: <Notification /> },
      { path: 'feed', element: <Feed /> },
    ],
  },
]);

export default router;
