import { CustomRouteObject } from './rootRouter';
import WriteEventPromotionPage from 'pages/promotion/writeEvent';

const promotionRoute: CustomRouteObject = {
  path: 'promotion',
  children: [
    {
      path: '1',
      element: <WriteEventPromotionPage />,
      routeEvent: {
        path: '1',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: true,
      },
    },
  ],
};
export default promotionRoute;
