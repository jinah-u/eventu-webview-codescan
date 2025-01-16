import IpadPromotion from 'pages/promotion/ipad';
import { CustomRouteObject } from './rootRouter';

const promotionRoute: CustomRouteObject = {
  path: 'promotion',
  children: [
    {
      path: '1',
      element: <IpadPromotion />,
      routeEvent: {
        path: '/1',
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
