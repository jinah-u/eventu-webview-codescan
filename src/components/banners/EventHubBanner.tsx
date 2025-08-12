import BaseBanner from './BaseBanner';
import { useGetBanner } from '../../queries/useBannerrQuery';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { CSSProperties } from 'react';

const style: CSSProperties = {
  borderRadius: 16,
  overflow: 'hidden',
  isolation: 'isolate', // for ios
};

const EventHubBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner('201016', isLogin, true);

  const bannerInfo = data?.result.list;

  return (
    <BaseBanner
      ratio={{ x: 960, y: 198 }}
      bannerInfo={bannerInfo}
      isAllowEmpty={false}
      style={style}
      // logAnalyticsEventName="home_click_top_banner_ads"
    />
  );
};
export default EventHubBanner;
