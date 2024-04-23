import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { Home, DesignSystem, WebViewInterfaceTest, EventWrite } from 'pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'event/write', element: <EventWrite /> },
      { path: 'design-system', element: <DesignSystem /> },
      { path: 'interface-test', element: <WebViewInterfaceTest /> },
    ],
  },
]);

export default router;
