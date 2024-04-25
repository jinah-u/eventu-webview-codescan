import { EventWrite } from 'pages';
import { RouteObject } from 'react-router-dom';

const eventRoute: RouteObject = {
  path: 'event',
  children: [{ path: 'write', element: <EventWrite /> }],
};
export default eventRoute;
