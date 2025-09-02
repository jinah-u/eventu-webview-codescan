import * as S from './Home.style';
import { Footer, HomeTopBanner } from 'components';
import { useEffect, useRef } from 'react';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import HomeInterestPrizeList from 'pages/home/component/HomeInterestPrizeList';
import HomePopularEventPrizeList from './component/HomePopularEventPrizeList';
import HomeEndlineEventList from './component/HomeEndlineEventList';
import HomeMonthlyEventList from './component/HomeMonthlyEventList';
import HomeMagazineList from './component/HomeMagazineList';
import useExpirePoint from '../../hooks/useExpirePoint';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const Home = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { query, querySuccess, openExpirePointsModal } = useExpirePoint(isLogin); // 로그인 상태이면 fetch
  const containerDiv = useRef<HTMLDivElement>(null);

  // 소멸 예정 포인트 알림
  useEffect(() => {
    (async () => {
      if (query && querySuccess) {
        // 결과가 존재하면,
        if (query.result) {
          // 소멸 예정일이 30일일 때,
          // 20250825 리워드 프로모션 대응 2, 3일 뒤 소멸 포인트 안내 추가
          if ([2, 3, 30].includes(query.result)) {
            // 소멸예정팝업 노출
            await openExpirePointsModal(query.result);
          }
        }
      }
    })();
  }, [querySuccess]);

  useEffect(() => {
    const element = containerDiv.current;
    if (!element) return;
    setTimeout(() => {
      element.scrollIntoView({ behavior: 'auto' });
      element.scrollTop = 0;
    }, 100);
  }, [containerDiv]);

  //firebase analytics 홈탭 페이지 도달 시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_home' });

    // 홈으로 돌아왔을 때 상단이동
    // containerDiv.current.scrollIntoView();
  }, []);

  return (
    <S.HomeContainer ref={containerDiv}>
      <HomeTopBanner />
      <S.HomeContentContainer>
        <HomePopularEventPrizeList />
        <HomeEndlineEventList />
        {isLogin && <HomeInterestPrizeList />}
        <HomeMonthlyEventList />
        <HomeMagazineList />
      </S.HomeContentContainer>
      <Footer />
    </S.HomeContainer>
  );
};
export default Home;
