import { CustomRouteObject } from './rootRouter';
import Promotion1Page from 'pages/promotion/1';
import Promotion4Page from 'pages/promotion/4';

const promotionRoute: CustomRouteObject = {
  path: 'promotion',
  children: [
    {
      path: '1',
      element: <Promotion1Page />,
      routeEvent: {
        path: '1',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: '2and3',
      element: <Promotion1Page />,
      routeEvent: {
        path: '1',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: true,
      },
    },
    {
      path: '4',
      element: <Promotion4Page />,
      routeEvent: {
        path: '4',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
  ],
};
export default promotionRoute;
