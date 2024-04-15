import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { Home, DesignSystem } from 'pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'design-system', element: <DesignSystem /> },
    ],
  },
]);

export default router;
