import * as S from './EventHub.style';
import { useGetBannerInfinte } from '../../queries/useBannerrQuery';
import BaseBanner from '../../components/banners/BaseBanner';
import { EventUTypography, InfiniteScroll } from '../../components';
import { useCheckSessionM } from '../../queries/useMemberQuery';
import { useEffect, useState } from 'react';
import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const BANNER_STYLES = {
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    isolation: 'isolate', // for iOS
  },
  bannerRatio: {
    x: 640,
    y: 204,
  },
} as const;

const EventHubPage = () => {
  const msgService = new PostMessageService();
  const { mutateAsync: checkSession } = useCheckSessionM();
  const [isLogin, setIsLogin] = useState(false);
  const bannerResult = useGetBannerInfinte('201013', isLogin, isLogin);
  const { logAnalyticsEvent } = usePostMessage(msgService);

  useEffect(() => {
    checkSession().then(() => setIsLogin(true));
  }, [checkSession]);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_promolist' });
  }, []);

  const renderTitle = () => (
    <S.TitleWrapper>
      <EventUTypography typographyKey="subHeadingB" colorKey="black100">
        이벤트U 에서
        <br />
        직접 진행하는 이벤트를 확인하세요!
      </EventUTypography>
    </S.TitleWrapper>
  );

  const renderBanners = () =>
    bannerResult.data.pages.map(page =>
      page.result.list.map(banner => (
        <S.BannerWrapper key={banner.bannerId}>
          <BaseBanner
            ratio={BANNER_STYLES.bannerRatio}
            style={BANNER_STYLES.container}
            bannerInfo={[{ ...banner }]}
          />
        </S.BannerWrapper>
      )),
    );

  const renderEmptyState = () => (
    <S.EmptyContentContainer minusHeight={163}>
      <S.NoResultIcon />
      진행중인 이벤트가 없어요
    </S.EmptyContentContainer>
  );

  return (
    <S.PageContainer>
      <InfiniteScroll useInfiniteQueryResult={bannerResult}>
        {bannerResult.isLoading ? (
          <></>
        ) : bannerResult.data?.pages.length > 0 &&
          bannerResult.data?.pages[0].result?.pagination.total > 0 ? (
          <>
            {renderTitle()}
            {renderBanners()}
          </>
        ) : (
          renderEmptyState()
        )}
      </InfiniteScroll>
    </S.PageContainer>
  );
};

export default EventHubPage;
