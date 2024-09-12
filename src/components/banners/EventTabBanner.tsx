import { CSSProperties } from 'react';
import BaseBanner from './BaseBanner';
import { useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';

const style: CSSProperties = {
  borderRadius: 12,
  overflow: 'hidden',
  isolation: 'isolate', // for ios
};

const EventTabBanner = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data } = useGetBanner('201007', isLogin, !checkSession.isLoading);
  return <BaseBanner ratio={{ x: 640, y: 204 }} bannerInfo={data?.result.list} style={style} />;
};
export default EventTabBanner;
