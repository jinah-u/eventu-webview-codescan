import {
  Benefit,
  Attendance,
  TodayOfMission,
  FriendInvit,
  Magazine,
  MagazineDetail,
} from 'pages/benefit';
import Drawing from 'pages/benefit/drawing/Drawing';
import WinningList from '../pages/benefit/drawing/winning/WinningList';
import WinningDetail from '../pages/benefit/drawing/winning/WinningDetail';
import { CustomRouteObject } from './rootRouter';

const benefitRoute: CustomRouteObject = {
  path: 'benefit',
  children: [
    {
      index: true,
      element: <Benefit />,
      routeEvent: {
        path: '/benefit',
        title: '혜택',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'notification' },
        rightBtn: { type: 'search' },
        isHeader: true,
        isBottomTab: true,
      },
    },
    {
      path: 'attendance',
      element: <Attendance />,
      routeEvent: {
        path: '/benefit/attendance',
        title: '출석체크',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'today-of-mission',
      element: <TodayOfMission />,
      routeEvent: {
        path: '/benefit/today-of-mission',
        title: '오늘의 미션',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'invite',
      element: <FriendInvit />,
      routeEvent: {
        path: '/benefit/invite',
        title: '친구 초대',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'invite/:inviteCd',
      element: <FriendInvit />,
      routeEvent: {
        path: '/benefit/invite/:inviteCd',
        title: '친구 초대',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'magazine',
      element: <Magazine />,
      routeEvent: {
        path: '/benefit/magazine',
        title: '매거진',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'magazine/:magazineId',
      element: <MagazineDetail />,
      routeEvent: {
        path: '/benefit/magazine/:magazineId',
        title: '매거진',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'drawing',
      element: <Drawing />,
      routeEvent: {
        path: '/benefit/drawing',
        title: '행운경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'winning-history' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'drawing/winning',
      element: <WinningList />,
      routeEvent: {
        path: '/benefit/drawing/winning',
        title: '당첨내역',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'home' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'drawing/winning/:winningId',
      element: <WinningDetail />,
      routeEvent: {
        path: '/benefit/drawing/winning/:winningId',
        title: ' ',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
  ],
};
export default benefitRoute;
