import { MonthlyEvent, MonthlyEventAddress } from 'pages';
import { CustomRouteObject } from './rootRouter';

const monthlyEventRoute: CustomRouteObject = {
  path: 'monthly-event',
  children: [
    {
      path: ':status/:eventId',
      element: <MonthlyEvent />,
      routeEvent: {
        path: '/monthly-event/:status/:eventId',
        title: '경품이벤트',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: ':status/:eventId/:applicantId',
      element: <MonthlyEvent />,
    },
    {
      path: 'winning/address/:eventId',
      element: <MonthlyEventAddress />,
      routeEvent: {
        path: '/monthly-event/:status/:eventId',
        title: '경품이벤트',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
  ],
};
export default monthlyEventRoute;
