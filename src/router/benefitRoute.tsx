import {
  Benefit,
  Attendance,
  TodayOfMission,
  FriendInvit,
  Magazine,
  LuckyPrize,
  MagazineDetail,
} from 'pages/benefit';
import { RouteObject } from 'react-router-dom';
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
    },
    {
      path: 'attendance',
      element: <Attendance />,
    },
    {
      path: 'today-of-mission',
      element: <TodayOfMission />,
    },
    {
      path: 'invite',
      element: <FriendInvit />,
    },
    {
      path: 'magazine',
      children: [
        {
          index: true,
          element: <Magazine />,
        },
        {
          path: ':magazineId',
          element: <MagazineDetail />,
        },
      ],
    },
    {
      path: 'drawing',
      element: <Drawing />,
    },
    {
      path: 'drawing/winning',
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
      element: <WinningList />,
    },
    {
      path: 'drawing/winning/:winningId',
      element: <WinningDetail />,
    },
  ],
};
export default benefitRoute;
