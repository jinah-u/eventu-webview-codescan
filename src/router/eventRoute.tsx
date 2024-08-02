import { Event, EventDetail, EventReport, EventWriteApplyUrl, EventWriteDetail } from 'pages';
import { RouteObject } from 'react-router-dom';
import EndlineEvent from '../pages/event/EndlineEvent';
import BrandPrize from '../pages/event/BrandPrize';
import BrandPrizeDetail from '../pages/event/BrandPrizeDetail';
import ApplyTypeEvent from '../pages/event/ApplyTypeEvent';
import PopularBrandPrize from '../pages/event/PopularBrandPrize';
import PopularBrandPrizeTotal from '../pages/event/PopularBrandPrizeTotal';
import AuthorProfile from '../pages/event/author';

const eventRoute: RouteObject = {
  path: 'event',
  children: [
    { index: true, element: <Event /> },
    { path: ':eventId', element: <EventDetail /> },
    { path: ':eventId/modify', element: <EventWriteDetail /> },
    { path: '0/register', element: <EventWriteApplyUrl /> },
    { path: '0/register/detail', element: <EventWriteDetail /> },
    { path: ':eventId/report', element: <EventReport /> },
    { path: 'endline/:applyTypeId', element: <EndlineEvent /> },
    { path: 'brand-prize', element: <BrandPrize /> },
    { path: 'brand-prize/:keywordId', element: <BrandPrizeDetail /> },
    { path: 'apply-type', element: <ApplyTypeEvent /> },
    { path: 'popular/:keywordId', element: <PopularBrandPrize /> },
    { path: 'popular/total', element: <PopularBrandPrizeTotal /> },
    { path: 'author/:memberId', element: <AuthorProfile /> },
  ],
};
export default eventRoute;
