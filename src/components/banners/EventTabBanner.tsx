import { CSSProperties } from 'react';
import BaseBanner from './BaseBanner';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const style: CSSProperties = {
  // borderRadius: 20,
  overflow: 'hidden',
  isolation: 'isolate', // for ios
};

const EventTabBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner('201007', isLogin, !checkSession.isLoading);

  //firebase analytics 이벤트탭 하단 배너 클릭시
  return (
    <BaseBanner
      ratio={{ x: 640, y: 204 }}
      bannerInfo={data?.result.list}
      style={style}
      logAnalyticsEventName="event_click_bottom_banner_ads"
    />
  );
};
export default EventTabBanner;
