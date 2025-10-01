import * as S from './Home.style';
import { Footer } from 'components';
import { useEffect, useRef } from 'react';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import HomeInterestPrizeList from 'pages/home/component/HomeInterestPrizeList';
import HomePopularEventPrizeList from './component/HomePopularEventPrizeList';
import HomeEndlineEventList from './component/HomeEndlineEventList';
import HomeMonthlyEventList from './component/HomeMonthlyEventList';
import HomeMagazineList from './component/HomeMagazineList';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import AdBanner from 'components/ads/banner';

const Home = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const containerDiv = useRef<HTMLDivElement>(null);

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
      <AdBanner placementCd={isLogin ? '201003' : '201004'} />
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
