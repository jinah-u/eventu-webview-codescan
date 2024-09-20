import { createBrowserRouter, RouteObject } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { DesignSystem, Home, Notification, Search, WebViewInterfaceTest } from 'pages';
import eventRoute from './eventRoute';
import benefitRoute from './benefitRoute';
import mypageRoute from './mypageRoute';
import monthlyEventRoute from './monthlyEventRoute';
import Feed from '../pages/feed/Feed';
import { PostMessageService } from '../services';
import PushTestPage from '../pages/PushTestPage';

const handleRouteEvent = async (routeEvent: Message.RouteEvent, service: PostMessageService) => {
  service.postMessage({ type: 'route', payload: routeEvent });
  return true;
};

export type CustomRouteObject = RouteObject & {
  routeEvent?: Message.RouteEvent & { isPullRequestLoading?: boolean };
  children?: CustomRouteObject[];
};

const customRouteList: CustomRouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'home',
        element: <Home />,
        routeEvent: {
          path: '/home',
          eventType: 'push',
          direction: 'left',
          isBottomTab: true,
          isHeader: true,
          isPullRequestLoading: true,
          leftBtn: { type: 'notification' },
          rightBtn: { type: 'search' },
        },
      },
      eventRoute,
      benefitRoute,
      mypageRoute,
      monthlyEventRoute,
      {
        path: 'search',
        element: <Search />,
        routeEvent: {
          path: '/search',
          eventType: 'push',
          direction: 'left',
          isHeader: false,
          isBottomTab: false,
        },
      },
      { path: 'design-system', element: <DesignSystem /> },
      { path: 'interface-test', element: <WebViewInterfaceTest /> },
      {
        path: 'notification',
        element: <Notification />,
        routeEvent: {
          path: '/notification',
          eventType: 'push',
          isHeader: true,
          title: '알림',
          direction: 'left',
          leftBtn: { type: 'back' },
          isBottomTab: false,
        },
      },
      { path: 'feed', element: <Feed /> },
      { path: 'push-test', element: <PushTestPage /> },
    ],
  },
];

const convertRouteObjectList = (routeList: CustomRouteObject[]): RouteObject[] => {
  const service = new PostMessageService();
  return routeList.map(route => {
    return {
      ...route,
      children: !!route.children ? convertRouteObjectList(route.children) : undefined,
      loader: async (args, handlerCtx) => {
        console.warn(route.routeEvent);
        return route.routeEvent ? handleRouteEvent(route.routeEvent, service) : () => {};
      },
    } as RouteObject;
  });
};

const createCustomBrowserRouter = (routeList: CustomRouteObject[]): any => {
  return createBrowserRouter(convertRouteObjectList(routeList));
};

const router = createCustomBrowserRouter(customRouteList);
//const router = createBrowserRouter(customRouteList);

export default router;
