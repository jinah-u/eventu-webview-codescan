import { CustomRouteObject } from './rootRouter';
import EventWrite2506 from 'pages/promotion/eventWrite/2506';
import MemberInvite2506 from 'pages/promotion/memberInvite/2506';
import MemberInvite2507 from 'pages/promotion/memberInvite/2507';
import MemberInvite2508 from 'pages/promotion/memberInvite/2508';
import TimeAttack2509 from 'pages/promotion/timeAttack/2509';
import TimeAttack2512Page from 'pages/promotion/timeAttack/2512';
import TimeAttack2601Page from 'pages/promotion/timeAttack/2601';

const promotionRoute: CustomRouteObject = {
  path: 'promotion',
  children: [
    {
      path: '1',
      element: <EventWrite2506 />,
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
      element: <MemberInvite2506 />,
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
      element: <MemberInvite2506 />,
      routeEvent: {
        path: '2and3/:cd',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'memberInvite/2507',
      element: <MemberInvite2507 />,
      routeEvent: {
        path: 'memberInvite/2507',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'memberInvite/2507/:cd',
      element: <MemberInvite2507 />,
      routeEvent: {
        path: 'memberInvite/2507/:cd',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'memberInvite/2508',
      element: <MemberInvite2508 />,
      routeEvent: {
        path: 'memberInvite/2508',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'memberInvite/2508/:cd',
      element: <MemberInvite2508 />,
      routeEvent: {
        path: 'memberInvite/2508/:cd',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'timeAttack/2509',
      element: <TimeAttack2509 />,
      routeEvent: {
        path: 'timeAttack/2509',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'timeAttack/2512',
      element: <TimeAttack2512Page />,
      routeEvent: {
        path: 'timeAttack/2509',
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: false,
      },
    },
    {
      path: 'timeAttack/2601',
      element: <TimeAttack2601Page />,
      routeEvent: {
        path: 'timeAttack/2601',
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
