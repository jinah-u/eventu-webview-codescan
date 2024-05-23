import { Event, EventDetail, EventWrite } from 'pages';
import { RouteObject } from 'react-router-dom';

const eventRoute: RouteObject = {
  path: 'event',
  children: [
    { index: true, element: <Event /> },
    { path: ':eventId', element: <EventDetail /> },
    { path: ':eventId/write', element: <EventWrite /> },
  ],
};
export default eventRoute;
