import {
  Mypage,
  InterestBrandPrize,
  PointHistory,
  Setting,
  Faq,
  Notice,
  Qna,
  QnaDetail,
  QnaWrite,
  Terms,
  TermsDetail,
} from 'pages';
import MyProfile from 'pages/mypage/mypage/myProfile';
import Account from '../pages/mypage/setting/account/Account';
import AccountPhone from '../pages/mypage/setting/account/phone/Phone';
import AccountWithdraw from '../pages/mypage/setting/account/withdraw/Withdraw';
import MemberClass from '../pages/mypage/memberClass/MemberClass';
import { CustomRouteObject } from './rootRouter';
import { TERMS_CD_DATA } from 'constants/cs';

const getTermsDetailRoutes: () => CustomRouteObject[] = () =>
  Object.entries(TERMS_CD_DATA).map(([_, terms]) => ({
    path: `terms/${terms.termsCd}`,
    element: <TermsDetail />,
    routeEvent: {
      path: `/terms/${terms.termsCd}`,
      title: terms.termsTitle,
      eventType: 'push',
      direction: 'left',
      leftBtn: { type: 'back' },
      isHeader: true,
      isBottomTab: false,
    },
  }));

const mypageRoute: CustomRouteObject = {
  path: 'mypage',
  children: [
    {
      index: true,
      element: <Mypage />,
      routeEvent: {
        path: '/mypage',
        title: '마이페이지',
        eventType: 'push',
        direction: 'left',
        isBottomTab: true,
        isHeader: true,
        leftBtn: { type: 'notification' },
        rightBtn: { type: 'setting' },
      },
    },
    {
      path: 'profile',
      element: <MyProfile />,
      routeEvent: {
        path: '/profile',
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
      routeEvent: {
        path: '/interest-brand-prize',
        title: '관심 브랜드/경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'point-history',
      element: <PointHistory />,
      routeEvent: {
        path: '/point-history',
        eventType: 'push',
        title: '포인트',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'member-class',
      element: <MemberClass />,
      routeEvent: {
        path: '/member-class',
        eventType: 'push',
        title: '회원등급',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'setting',
      children: [
        {
          index: true,
          element: <Setting />,
          routeEvent: {
            path: '/setting',
            title: '설정',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'account',
          element: <Account />,
          routeEvent: {
            path: '/account',
            title: '계정관리',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'phone',
          element: <AccountPhone />,
          routeEvent: {
            path: '/phone',
            title: '휴대폰 번호',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'faq',
          element: <Faq />,
          routeEvent: {
            path: '//faq',
            eventType: 'push',
            title: '고객센터',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'notice',
          element: <Notice />,
          routeEvent: {
            path: '/notice',
            title: '공지사항',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'qna',
          element: <Qna />,
          routeEvent: {
            path: '/qna',
            eventType: 'push',
            title: '1:1 문의',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'qna/0',
          element: <QnaWrite />,
          routeEvent: {
            path: '/qna/0',
            eventType: 'push',
            title: '1:1 문의',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'qna/:qnaId',
          element: <QnaDetail />,
          routeEvent: {
            path: '/qna/:qnaId',
            eventType: 'push',
            title: '1:1 문의',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        {
          path: 'terms',
          element: <Terms />,
          routeEvent: {
            path: '/terms',
            title: '약관 및 정책',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
        ...getTermsDetailRoutes(),
        {
          path: 'withdraw',
          element: <AccountWithdraw />,
          routeEvent: {
            path: '/withdraw',
            title: '회원탈퇴',
            eventType: 'push',
            direction: 'left',
            leftBtn: { type: 'back' },
            isHeader: true,
            isBottomTab: false,
          },
        },
      ],
    },
  ],
};
export default mypageRoute;
