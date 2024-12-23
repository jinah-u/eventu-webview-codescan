import IpadPromotion from 'pages/promotion/202501';
import { CustomRouteObject } from './rootRouter';

const promotionRoute: CustomRouteObject = {
  path: 'promotion',
  children: [
    {
      path: 'ipad',
      element: <IpadPromotion />,
      routeEvent: {
        path: '/ipad',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: true,
        isHeader: true,
      },
    },
  ],
};
export default promotionRoute;
