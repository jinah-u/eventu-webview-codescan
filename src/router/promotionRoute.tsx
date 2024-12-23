import IpadPromotion from 'pages/promotion/ipad';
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
        isBottomTab: false,
        isHeader: true,
      },
    },
  ],
};
export default promotionRoute;
