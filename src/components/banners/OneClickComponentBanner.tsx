import BaseBanner from './BaseBanner';
import mockBannerImg1 from 'assets/images/banners/mock_banner_320_1.png';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const OneClickComponentBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner(isLogin ? '201005' : '201006', isLogin, !checkSession.isLoading);
  return <BaseBanner ratio={{ x: 640, y: 204 }} bannerInfo={data?.result.list} />;
};
export default OneClickComponentBanner;
