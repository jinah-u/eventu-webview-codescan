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
import { useErrorBoundary } from 'react-error-boundary';

const Home = () => {
  const service = new PostMessageService();
  const { openHomeBanner } = useHomeModal(service);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data: bannerData, isSuccess: isBannerSuccess } = useGetBanner(
    '201001',
    isLogin,
    !checkSession.isLoading,
  );
  const { query, querySuccess, checking, openExpirePointsModal } = useExpirePoint(isLogin); // 로그인 상태이면 fetch

  // 홈 팝업 배너
  useEffect(() => {
    (async () => {
      if (isBannerSuccess && service.isWebView) {
        const isDontShow = Cookies.get('home-popup-banner');
        const isOpenedThisSession = sessionStorage.getItem('session-home-popup-banner');

        if (!isDontShow && !isOpenedThisSession) {
          const isSelectedDontShowToday = await openHomeBanner(bannerData?.result.list || []);
          sessionStorage.setItem('session-home-popup-banner', 'Y');

          if (isSelectedDontShowToday) {
            const expiresTimestamp = dayjs().add(1, 'day').set('hour', 0).set('minute', 0).toDate();
            Cookies.set('home-popup-banner', 'Y', { expires: expiresTimestamp });
          }
        }
      }
    })();
  }, [isBannerSuccess]);

  // 소멸 예정 포인트 알림
  useEffect(() => {
    (async () => {
      if (query && querySuccess) {
        // 소멸 예정일이 0 이상일 때,
        console.debug(`소멸 예정일이 ${query.result}일 남음`);
        if (query.result > 0) {
          // 결과가 존재하면,
          if (query.result) {
            // 소멸예정팝업 노출
            await openExpirePointsModal(query.result);
            // 오늘 확인으로 처리
            await checking();
          }
        }
      }
    })();
  }, [querySuccess]);

  const { showBoundary } = useErrorBoundary();
  return (
    <>
      <S.HomeContainer>
        <HomeTopBanner />
        <S.HomeContentContainer style={{ marginTop: 4 }}>
          <button onClick={() => showBoundary('test')}>error</button>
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
