import * as S from './Home.style';
import { Footer, HomeTopBanner } from 'components';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { useAppStorage } from 'hooks';
import { PostMessageService } from 'services';
import useHomeModal from './component/modal/homeModal.hook';
import { HOME_BANNER_APP_STORAGE_KEY, HOME_BANNER_SESSION_STORAGE_KEY } from 'constants/home';
import { dateTimeUtils } from 'utils';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import { useGetBanner } from 'queries/useBannerrQuery';
import HomeInterestPrizeList from 'pages/home/component/HomeInterestPrizeList';
import HomePopularEventPrizeList from './component/HomePopularEventPrizeList';
import HomeEndlineEventList from './component/HomeEndlineEventList';
import HomeMonthlyEventList from './component/HomeMonthlyEventList';
import HomeMagazineList from './component/HomeMagazineList';

const Home = () => {
  const service = new PostMessageService();
  const { openHomeBanner } = useHomeModal(service);
  const appStorage = useAppStorage();

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data, isSuccess } = useGetBanner('201001', isLogin, !checkSession.isLoading);

  // 홈 팝업 배너
  useEffect(() => {
    const isOpenedThisSession = !!sessionStorage.getItem(HOME_BANNER_SESSION_STORAGE_KEY);
    if (isOpenedThisSession) {
      return;
    }
    sessionStorage.setItem(HOME_BANNER_SESSION_STORAGE_KEY, 'true');

    (async () => {
      const storageValue = service.isWebView
        ? await appStorage.getItem(HOME_BANNER_APP_STORAGE_KEY)
        : localStorage.getItem(HOME_BANNER_APP_STORAGE_KEY);

      if (storageValue) {
        const { timestamp } = JSON.parse(String(storageValue)) as AppStorage.HomeBannerData;
        const todayZero = dateTimeUtils.toZero(dayjs()).unix();
        if (todayZero < timestamp) {
          return;
        }
      }

      const isSelectedDontShowToday = await openHomeBanner(data?.result.list || []);
      if (isSelectedDontShowToday) {
        const storageData: AppStorage.HomeBannerData = {
          timestamp: dayjs().unix(),
        };
        service.isWebView
          ? await appStorage.setItem(HOME_BANNER_APP_STORAGE_KEY, JSON.stringify(storageData))
          : localStorage.setItem(HOME_BANNER_APP_STORAGE_KEY, JSON.stringify(storageData));
      }
    })();
  }, [appStorage, openHomeBanner, service.isWebView, isSuccess]);

  return (
    <>
      {!checkSession.isLoading && (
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
      )}
    </>
  );
};
export default Home;
