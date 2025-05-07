import { CustomRouteObject } from './rootRouter';
import Promotion1Page from 'pages/promotion/1';
import Promotion2And3Page from 'pages/promotion/2and3';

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
      element: <Promotion2And3Page />,
      routeEvent: {
        path: '2and3',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: '2and3/:cd',
      element: <Promotion2And3Page />,
      routeEvent: {
        path: '2and3/:cd',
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
