import * as S from './EventHub.style';
import { useGetBanner } from '../../queries/useBannerrQuery';
import BaseBanner from '../../components/banners/BaseBanner';
import { EventUTypography } from '../../components';
import { Banner } from '../../types';
import { useCheckSession } from '../../queries/useMemberQuery';

export const BANNER_STYLES = {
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
  const { isError, isLoading } = useCheckSession(true);
  const isLogin = !isLoading && !isError;

  const { data: bannerData, isLoading: dataLoading } = useGetBanner('201013', isLogin, true);

  const renderBanners = (banners: Banner.Common[]) => (
    <>
      <S.TitleWrapper>
        <EventUTypography typographyKey="subHeadingB" colorKey="black100">
          이벤트U 에서
          <br />
          직접 진행하는 이벤트를 확인하세요!
        </EventUTypography>
      </S.TitleWrapper>
      {banners.map(banner => (
        <S.BannerWrapper key={banner.bannerId}>
          <BaseBanner
            ratio={BANNER_STYLES.bannerRatio}
            style={BANNER_STYLES.container}
            bannerInfo={[{ ...banner }]}
          />
        </S.BannerWrapper>
      ))}
    </>
  );

  const renderEmptyState = () => (
    <S.EmptyContentContainer minusHeight={163}>
      <S.NoResultIcon />
      진행중인 이벤트가 없어요
    </S.EmptyContentContainer>
  );

  return (
    <S.PageContainer>
      {dataLoading ? (
        <></>
      ) : bannerData &&
        bannerData.result &&
        bannerData.result.list &&
        bannerData.result.list.length > 0 ? (
        renderBanners(bannerData.result.list)
      ) : (
        renderEmptyState()
      )}
    </S.PageContainer>
  );
};

export default EventHubPage;
