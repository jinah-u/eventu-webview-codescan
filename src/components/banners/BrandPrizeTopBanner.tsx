import BaseBanner from './BaseBanner';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const BrandPrizeTopBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner('201008', isLogin, !checkSession.isLoading);

  return (
    <BaseBanner
      ratio={{ x: 360, y: 124 }}
      bannerInfo={data?.result.list}
      logAnalyticsEventName="eventBygift_click_top_banner_ads"
      isAllowEmpty
    />
  );
};
export default BrandPrizeTopBanner;
