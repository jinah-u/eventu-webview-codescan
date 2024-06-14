import { Event, EventDetail, EventReport, EventWriteApplyUrl, EventWriteDetail } from 'pages';
import { RouteObject } from 'react-router-dom';

const eventRoute: RouteObject = {
  path: 'event',
  children: [
    { index: true, element: <Event /> },
    { path: ':eventId', element: <EventDetail /> },
    { path: ':eventId/modify', element: <EventWriteDetail /> },
    { path: '0/register', element: <EventWriteApplyUrl /> },
    { path: '0/register/detail', element: <EventWriteDetail /> },
    { path: ':eventId/report', element: <EventReport /> },
  ],
};
export default eventRoute;
