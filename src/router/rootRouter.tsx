import { createBrowserRouter } from 'react-router-dom';
import RootLayout from 'layouts/RootLayout';
import DesignSystem from 'pages/DesignSystem';
import RouteErrorBoundary from 'pages/exception/RouteErrorBoundary';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [{ index: true, element: <DesignSystem /> }],
    errorElement: <RouteErrorBoundary />,
  },
]);

export default router;
