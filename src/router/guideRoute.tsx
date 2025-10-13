import { CustomRouteObject } from './rootRouter';
import AdidSettingGuidePage from 'pages/guide/adidSetting';

const guideRoute: CustomRouteObject = {
  path: 'guide',
  children: [
    {
      path: 'adidSetting',
      element: <AdidSettingGuidePage />,
      routeEvent: {
        path: '/adidSetting',
        title: '이벤트U 권한 허용 가이드',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: true,
      },
    },
  ],
};

export default guideRoute;
