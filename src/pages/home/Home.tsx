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
import useExpirePoint from '../../hooks/useExpirePoint';

const Home = () => {
  const service = new PostMessageService();
  const { openHomeBanner } = useHomeModal(service);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data, isSuccess } = useGetBanner('201001', isLogin, !checkSession.isLoading);
  const { query, querySuccess, isChecked, checking, openExpirePointsModal } = useExpirePoint();

  // 홈 팝업 배너
  useEffect(() => {
    (async () => {
      if (query && querySuccess) {
        // 소멸 예정일이 0 이상일 때,
        if (query.result > 0) {
          // 오늘 확인했는가?
          console.debug('query', query);
          const check = await isChecked();
          if (!check) {
            // 결과가 존재하면,
            if (query.result) {
              // 소멸예정팝업 노출
              await openExpirePointsModal(query.result);
              // 오늘 확인으로 처리
              await checking();
            }
          }
        }
      }
      if (isSuccess && service.isWebView) {
        const isOpenBanner = Cookies.get('HomeBottomBanner');
        if (!isOpenBanner) {
          const isSelectedDontShowToday = await openHomeBanner(data?.result.list || []);
          if (isSelectedDontShowToday) {
            const expiresTimestamp = dayjs().add(1, 'day').set('hour', 0).set('minute', 0).toDate();
            Cookies.set('HomeBottomBanner', 'Y', { expires: expiresTimestamp });
          }
        }
      }
    })();
  }, [querySuccess]);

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
