import { Event, EventDetail, EventWrite, EventReport } from 'pages';
import { RouteObject } from 'react-router-dom';
import EndlineEvent from '../pages/event/EndlineEvent';
import BrandPrize from '../pages/event/BrandPrize';

const eventRoute: RouteObject = {
  path: 'event',
  children: [
    { index: true, element: <Event /> },
    { path: ':eventId', element: <EventDetail /> },
    { path: ':eventId/write', element: <EventWrite /> },
    { path: ':eventId/report', element: <EventReport /> },
    { path: 'endline', element: <EndlineEvent /> },
    { path: 'brandPrize', element: <BrandPrize /> },
  ],
};
export default eventRoute;
