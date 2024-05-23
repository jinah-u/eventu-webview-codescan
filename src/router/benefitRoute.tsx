import Benefit from 'pages/benefit/Benefit';
import { RouteObject } from 'react-router-dom';

const benefitRoute: RouteObject = {
  path: 'benefit',
  children: [
    {
      index: true,
      element: <Benefit />,
    },
  ],
};
export default benefitRoute;
