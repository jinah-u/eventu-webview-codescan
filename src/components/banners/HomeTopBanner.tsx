import BaseBanner from './BaseBanner';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const HomeTopBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner(isLogin ? '201003' : '201004', isLogin, !checkSession.isLoading);

  //firebase analytics 홈 상단 배너 클릭 시
  return (
    <BaseBanner
      ratio={{ x: 720, y: 400 }}
      bannerInfo={data?.result.list}
      isAllowEmpty
      logAnalyticsEventName="home_click_top_banner_ads"
    />
  );
};
export default HomeTopBanner;
