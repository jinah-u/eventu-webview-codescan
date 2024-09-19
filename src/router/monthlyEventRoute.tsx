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
      path: 'winning/address/:applicantId/edit',
      element: <MonthlyEventAddress isEdit={true} />,
      routeEvent: {
        path: 'winning/address/:applicantId/edit',
        title: '당첨 정보 입력',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'winning/address/:applicantId',
      element: <MonthlyEventAddress />,
      routeEvent: {
        path: 'winning/address/:applicantId',
        title: '당첨 배송 정보',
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
