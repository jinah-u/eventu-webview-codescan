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
        title: '',
        eventType: 'push',
        direction: 'left',
        isBottomTab: false,
        isHeader: true,
      },
    },
  ],
};

export default guideRoute;
