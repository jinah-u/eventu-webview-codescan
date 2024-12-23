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
        title: '프로모션',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isBottomTab: true,
        isHeader: true,
      },
    },
  ],
};
export default promotionRoute;
