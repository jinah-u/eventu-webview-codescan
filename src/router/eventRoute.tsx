import { Event, EventDetail, EventReport, EventWriteApplyUrl, EventWriteDetail } from 'pages';
import EndlineEvent from '../pages/event/EndlineEvent';
import BrandPrize from '../pages/event/BrandPrize';
import BrandPrizeDetail from '../pages/event/BrandPrizeDetail';
import ApplyTypeEvent from '../pages/event/ApplyTypeEvent';
import PopularBrandPrize from '../pages/event/PopularBrandPrize';
import PopularBrandPrizeTotal from '../pages/event/PopularBrandPrizeTotal';
import AuthorProfile from '../pages/event/author/Author';
import { CustomRouteObject } from './rootRouter';
import AuthorReport from '../pages/event/author/report/Report';

const eventRoute: CustomRouteObject = {
  path: 'event',
  children: [
    {
      index: true,
      element: <Event />,
      routeEvent: {
        path: '/event',
        title: '이벤트',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'notification' },
        rightBtn: { type: 'search' },
        isHeader: true,
        isBottomTab: true,
      },
    },
    {
      path: ':eventId',
      element: <EventDetail />,
      routeEvent: {
        path: '/event/:eventId',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: false,
        isBottomTab: false,
      },
    },
    {
      path: ':eventId/write/apply-url',
      element: <EventWriteApplyUrl />,
      routeEvent: {
        path: '/event/:eventId/write/apply-url',
        title: '이벤트 글쓰기',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: '0/write',
      element: <EventWriteDetail />,
      routeEvent: {
        path: '/event/0/write',
        title: '이벤트 글쓰기',
        eventType: 'replace',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'temp-save', title: '임시 저장' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: ':eventId/write',
      element: <EventWriteDetail />,
      routeEvent: {
        path: '/event/:eventId/modify',
        title: '이벤트 글쓰기',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: ':eventId/report',
      element: <EventReport />,
      routeEvent: {
        path: '/event/:eventId/report',
        title: ' ',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'endline',
      element: <EndlineEvent />,
      routeEvent: {
        path: '/event/endline',
        title: '마감임박 이벤트',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
        isPullRequestLoading: true,
      },
    },
    {
      path: 'brand-prize',
      element: <BrandPrize />,
      routeEvent: {
        path: '/mypage/interest-brand-prize',
        title: '브랜드/경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'search' },
        isHeader: true,
        isBottomTab: false,
        isPullRequestLoading: true,
      },
    },
    {
      path: 'brand-prize/:keywordId',
      element: <BrandPrizeDetail />,
      routeEvent: {
        path: '/event/brand-prize/:keywordId',
        title: '브랜드/경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'home' },
        isHeader: true,
        isBottomTab: false,
        isPullRequestLoading: true,
      },
    },
    {
      path: 'apply-type',
      element: <ApplyTypeEvent />,
      routeEvent: {
        path: '/event/apply-type',
        title: '참여별 이벤트',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'search' },
        isHeader: true,
        isBottomTab: false,
        isPullRequestLoading: true,
      },
    },
    {
      path: 'popular',
      element: <PopularBrandPrize />,
      routeEvent: {
        path: '/event/popular',
        title: '인기 브랜드/경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
        isPullRequestLoading: true,
      },
    },
    {
      path: 'popular/total',
      element: <PopularBrandPrizeTotal />,
      routeEvent: {
        path: '/event/popular/total',
        title: '인기 브랜드/경품',
        eventType: 'push',
        direction: 'left',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'author/:memberId',
      element: <AuthorProfile />,
      routeEvent: {
        path: '/event/author/:memberId',
        eventType: 'push',
        direction: 'left',
        title: ' ',
        leftBtn: { type: 'back' },
        rightBtn: { type: 'more' },
        isHeader: true,
        isBottomTab: false,
      },
    },
    {
      path: 'author/:memberId/report',
      element: <AuthorReport />,
      routeEvent: {
        path: '/event/author/:memberId/report',
        eventType: 'push',
        direction: 'left',
        title: ' ',
        leftBtn: { type: 'back' },
        isHeader: true,
        isBottomTab: false,
      },
    },
  ],
};

export default eventRoute;
