import BaseBanner from './BaseBanner';
import mockBannerImg1 from 'assets/images/banners/mock_banner_360_1.png';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const HomeTopBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner(isLogin ? '201003' : '201004', isLogin, !checkSession.isLoading);

  return <BaseBanner ratio={{ x: 720, y: 400 }} bannerInfo={data?.result.list} />;
};
export default HomeTopBanner;
