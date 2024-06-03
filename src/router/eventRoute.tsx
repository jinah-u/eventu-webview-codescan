import { Event, EventDetail, EventWrite, EventReport } from 'pages';
import { RouteObject } from 'react-router-dom';

const eventRoute: RouteObject = {
  path: 'event',
  children: [
    { index: true, element: <Event /> },
    { path: ':eventId', element: <EventDetail /> },
    { path: ':eventId/write', element: <EventWrite /> },
    { path: ':eventId/report', element: <EventReport /> },
  ],
};
export default eventRoute;
