import {
  Mypage,
  InterestBrandPrize,
  PointHistory,
  ProfileManage,
  UserClass,
  Setting,
  AccountManage,
  CellPhoneManage,
  Faq,
  Notice,
  NotificationManage,
  Qna,
  QnaDetail,
  QnaWrite,
  Terms,
  TermsDetail,
  Withdrawal,
} from 'pages';
import { RouteObject } from 'react-router-dom';
import MyProfile from 'pages/mypage/mypage/myProfile';
import Account from '../pages/mypage/setting/setting/account';

const mypageRoute: RouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
    },
    {
      path: 'profile',
      element: <MyProfile />,
    },
    {
      path: 'interest-brand-prize',
      element: <InterestBrandPrize />,
    },
    {
      path: 'point-history',
      element: <PointHistory />,
    },
    {
      path: 'myProfile-manage',
      element: <ProfileManage />,
    },
    {
      path: 'user-class',
      element: <UserClass />,
    },
    {
      path: 'setting',
      children: [
        {
          index: true,
          element: <Setting />,
        },
        {
          path: 'account',
          element: <Account />,
        },
        {
          path: 'cell-phone-manage',
          element: <CellPhoneManage />,
        },
        {
          path: 'faq',
          element: <Faq />,
        },
        {
          path: 'notice',
          element: <Notice />,
        },
        {
          path: 'notificationManage',
          element: <NotificationManage />,
        },
        {
          path: 'qnas',
          element: <Qna />,
        },
        {
          path: 'qnas/0',
          element: <QnaWrite />,
        },
        {
          path: 'qnas/:qnaId',
          element: <QnaDetail />,
        },
        {
          path: 'terms',
          element: <Terms />,
        },
        {
          path: 'terms/:termId',
          element: <TermsDetail />,
        },
        {
          path: 'withdrawal',
          element: <Withdrawal />,
        },
      ],
    },
  ],
};
export default mypageRoute;
