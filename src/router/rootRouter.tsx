import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import DesignSystem from '../pages/DesignSystem';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [{ index: true, element: <DesignSystem /> }],
  },
]);

export default router;
