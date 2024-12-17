import BaseBanner from './BaseBanner';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';
import { CSSProperties } from 'react';

const style: CSSProperties = {
  borderRadius: 12,
  overflow: 'hidden',
  isolation: 'isolate', // for ios
};

const OneClickComponentBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner(isLogin ? '201005' : '201006', isLogin, !checkSession.isLoading);

  //firebase analytics 매월진행되는 경품이벤트 광고배너 클릭시
  return (
    <BaseBanner
      ratio={{ x: 640, y: 204 }}
      style={style}
      bannerInfo={data?.result.list}
      logAnalyticsEventName="monthlyEvent_click_bottom_banner_mkt"
    />
  );
};
export default OneClickComponentBanner;
