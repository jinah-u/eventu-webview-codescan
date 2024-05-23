import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { Home, DesignSystem, WebViewInterfaceTest, Search, NotificationPage } from 'pages';
import eventRoute from './eventRoute';
import benefitRoute from './benefitRoute';
import mypageRoute from './mypageRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      eventRoute,
      benefitRoute,
      mypageRoute,
      { path: 'search', element: <Search /> },
      { path: 'design-system', element: <DesignSystem /> },
      { path: 'interface-test', element: <WebViewInterfaceTest /> },
      { path: 'notification', element: <NotificationPage /> },
      { path: 'feed', element: <div>Feed</div> },
    ],
  },
]);

export default router;
