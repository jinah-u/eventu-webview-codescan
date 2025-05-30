import { createBrowserRouter, RouteObject } from 'react-router-dom';
import { RootLayout } from 'layouts';
import { Home, Notification, Search, EventHub } from 'pages';
import eventRoute from './eventRoute';
import benefitRoute from './benefitRoute';
import mypageRoute from './mypageRoute';
import monthlyEventRoute from './monthlyEventRoute';
import Feed from '../pages/feed/Feed';
import { PostMessageService } from '../services';
import NotFound404 from '../pages/error/NotFound404';
import { Message } from 'types';
import promotionRoute from './promotionRoute';
import guideRoute from './guideRoute';
import LoginBridgePage from 'pages/LoginBridge';

export type CustomRouteObject = RouteObject & {
  routeEvent?: Message.RouteEvent & { isPullRequestLoading?: boolean };
  children?: CustomRouteObject[];
};

const handleRouteEvent = async (routeEvent: Message.RouteEvent, service: PostMessageService) => {
  service.postMessage({ type: 'route', payload: routeEvent });
  return true;
};

const pullRequestEvent = () => {
  const service = new PostMessageService();
  const rootDiv = document.getElementById('root');
  if (!rootDiv) return;
  if (rootDiv.scrollTop < 0) {
    !rootDiv.classList.contains('scroll-lock') && rootDiv.classList.add('scroll-lock');
    service.postMessage({ type: 'disable-scroll', payload: {} });
    window.eventTarget.addEventListener(
      'enable-scroll',
      () => {
        rootDiv.classList.contains('scroll-lock') && rootDiv.classList.remove('scroll-lock');
      },
      { once: true },
    );
  }
};

const enablePullRequestEvent = () => {
  const rootDiv = document.getElementById('root');
  if (window?.Platform?.os === 'ios' && !!rootDiv) {
    rootDiv.addEventListener('scroll', pullRequestEvent);
  }
};

const disablePullRequestEvent = () => {
  const rootDiv = document.getElementById('root');
  if (!!rootDiv) {
    rootDiv.classList.contains('scroll-lock') && rootDiv.classList.remove('scroll-lock');
    rootDiv.removeEventListener('scroll', pullRequestEvent);
  }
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
          isPullRequestLoading: true,
        },
      },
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
      {
        path: 'feed',
        element: <Feed />,
        routeEvent: {
          path: '/feed',
          eventType: 'push',
          direction: 'left',
          isHeader: false,
          isBottomTab: true,
        },
      },
      promotionRoute,
      {
        path: 'eventHub',
        element: <EventHub />,
        routeEvent: {
          path: '/eventHub',
          title: '이벤트U 모아보기',
          eventType: 'push',
          direction: 'left',
          isHeader: true,
          isBottomTab: false,
        },
      },
      {
        path: 'loginBridge',
        element: <LoginBridgePage />,
        routeEvent: {
          path: '/loginBridge',
          title: '',
          eventType: 'push',
          direction: 'left',
          isHeader: true,
          leftBtn: { type: 'back' },
          isBottomTab: false,
        },
      },
      guideRoute,
      { path: '*', element: <NotFound404 /> },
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
        if (window?.Platform?.os === 'ios') {
          if (route.routeEvent?.isPullRequestLoading) {
            enablePullRequestEvent();
          } else {
            disablePullRequestEvent();
          }
        }
        return route.routeEvent ? handleRouteEvent(route.routeEvent, service) : () => {};
      },
    } as RouteObject;
  });
};

const createCustomBrowserRouter = (routeList: CustomRouteObject[]): any => {
  return createBrowserRouter(convertRouteObjectList(routeList), {
    basename: process.env.PUBLIC_URL || '/',
  });
};

const router = createCustomBrowserRouter(customRouteList);

export default router;
