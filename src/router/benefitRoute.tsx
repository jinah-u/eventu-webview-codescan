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

const benefitRoute: RouteObject = {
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
      children: [
        {
          index: true,
          element: <Drawing />,
        },
        {
          path: 'winning',
          element: <WinningList />,
        },
        {
          path: 'winning/:winningId',
          element: <WinningDetail />,
        },
      ],
    },
  ],
};
export default benefitRoute;
