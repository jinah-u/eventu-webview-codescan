import { MonthlyEvent, MonthlyEventAddress } from 'pages';
import { RouteObject } from 'react-router-dom';

const monthlyEventRoute: RouteObject = {
  path: 'monthly-event',
  children: [
    { path: ':status/:eventId', element: <MonthlyEvent /> },
    { path: ':status/:eventId/:applicantId', element: <MonthlyEvent /> },
    { path: 'winning/address/:eventId', element: <MonthlyEventAddress /> },
  ],
};
export default monthlyEventRoute;
