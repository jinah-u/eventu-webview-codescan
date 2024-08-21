import * as S from './Home.style';
import { Footer, HomeTopBanner } from 'components';
import { useEffect } from 'react';
import { PostMessageService } from 'services';
import useHomeModal from './component/modal/homeModal.hook';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import { useGetBanner } from 'queries/useBannerrQuery';
import HomeInterestPrizeList from 'pages/home/component/HomeInterestPrizeList';
import HomePopularEventPrizeList from './component/HomePopularEventPrizeList';
import HomeEndlineEventList from './component/HomeEndlineEventList';
import HomeMonthlyEventList from './component/HomeMonthlyEventList';
import HomeMagazineList from './component/HomeMagazineList';
import dayjs from 'dayjs';
import Cookies from 'js-cookie';

const Home = () => {
  const service = new PostMessageService();
  const { openHomeBanner } = useHomeModal(service);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data, isSuccess } = useGetBanner('201001', isLogin, !checkSession.isLoading);

  // 홈 팝업 배너
  useEffect(() => {
    (async () => {
      if (!isSuccess || !service.isWebView) return;

      const isOpenBanner = Cookies.get('HomeBottomBanner');
      if (!isOpenBanner) {
        const isSelectedDontShowToday = await openHomeBanner(data?.result.list || []);
        if (isSelectedDontShowToday) {
          const expiresTimestamp = dayjs().add(1, 'day').set('hour', 0).set('minute', 0).toDate();
          Cookies.set('HomeBottomBanner', 'Y', { expires: expiresTimestamp });
        }
      }
    })();
  }, [isSuccess]);

  return (
    <>
      <S.HomeContainer>
        <HomeTopBanner />
        <S.HomeContentContainer style={{ marginTop: 4 }}>
          <HomePopularEventPrizeList />
          <HomeEndlineEventList />
          {isLogin && <HomeInterestPrizeList />}
          <HomeMonthlyEventList />
          <HomeMagazineList />
        </S.HomeContentContainer>
        <Footer />
      </S.HomeContainer>
    </>
  );
};
export default Home;
