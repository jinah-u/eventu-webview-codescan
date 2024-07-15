import {
  Mypage,
  InterestBrandPrize,
  PointHistory,
  ProfileManage,
  Setting,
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
import Account from '../pages/mypage/setting/account/Account';
import AccountPhone from '../pages/mypage/setting/account/phone/Phone';
import AccountWithdraw from '../pages/mypage/setting/account/withdraw/Withdraw';
import MemberClass from '../pages/mypage/memberClass/MemberClass';
import { CustomRouteObject } from './rootRouter';

const mypageRoute: CustomRouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
    },
    {
      path: 'profile',
      element: <MyProfile />,
      routeEvent: {
        path: '/mypage/profile',
        eventType: 'push',
        title: '프로필 관리',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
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
      path: 'member-class',
      element: <MemberClass />,
    },
    {
      path: 'setting',
      element: <Setting />,
    },
    {
      path: 'setting/account',
      element: <Account />,
    },
    {
      path: 'setting/phone',
      element: <AccountPhone />,
    },
    {
      path: 'setting/faq',
      element: <Faq />,
    },
    {
      path: 'setting/notice',
      element: <Notice />,
    },
    {
      path: 'setting/notificationManage',
      element: <NotificationManage />,
    },
    {
      path: 'setting/qnas',
      element: <Qna />,
    },
    {
      path: 'setting/qnas/0',
      element: <QnaWrite />,
    },
    {
      path: 'setting/qnas/:qnaId',
      element: <QnaDetail />,
    },
    {
      path: 'setting/terms',
      element: <Terms />,
    },
    {
      path: 'setting/terms/:termId',
      element: <TermsDetail />,
    },
    {
      path: 'setting/withdraw',
      element: <AccountWithdraw />,
    },
  ],
};
export default mypageRoute;
