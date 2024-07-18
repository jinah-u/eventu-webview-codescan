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
      path: 'member-class',
      element: <MemberClass />,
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
          path: 'phone',
          element: <AccountPhone />,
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
          path: 'terms/:termsCd',
          element: <TermsDetail />,
        },
        {
          path: 'withdraw',
          element: <AccountWithdraw />,
        },
      ],
    },
  ],
};
export default mypageRoute;
