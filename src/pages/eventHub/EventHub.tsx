import * as S from './EventHub.style';
import { useGetBannerInfinte } from '../../queries/useBannerrQuery';
import BaseBanner from '../../components/banners/BaseBanner';
import { EventUTypography, InfiniteScroll } from '../../components';
import { useCheckSessionM } from '../../queries/useMemberQuery';
import { useEffect, useRef, useState } from 'react';
import ListTabs from '../../components/lists/ListTabs';
import { eventStore } from 'stores';
import { Search } from '../../types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { EventListWrap } from './EventHub.style';
import { useTheme } from '@mui/material';
import { EVENT_HUB_TYPE } from '../../constants/eventHub';
import { eventUColor } from '../../constants/colors';
import { Container } from '../../components/banners/BaseBanner.style';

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
  const [searchParams] = useSearchParams();
  const eventHubTypeId = Number(searchParams.get('type')) || 0;

  const webNavigate = useNavigate();
  const { mutateAsync: checkSession } = useCheckSessionM();
  const [isLogin, setIsLogin] = useState(false);
  const bannerResult = useGetBannerInfinte(
    '201013',
    eventHubTypeId === EVENT_HUB_TYPE.TOTAL ? EVENT_HUB_TYPE.INPROGRESS : eventHubTypeId,
    isLogin,
    isLogin,
  );
  const expiredBannerResult = useGetBannerInfinte(
    '201013',
    EVENT_HUB_TYPE.EXPIRED,
    isLogin,
    isLogin && eventHubTypeId === EVENT_HUB_TYPE.TOTAL,
  );

  const [tabInfo, setTabInfo] = useState<Search.TabInfoItem[]>([]);

  const theme = useTheme();

  const { eventHubTypes } = eventStore();

  const listRef = useRef<HTMLDivElement>(null);

  const handleClickTab = (eventHubTypeId: number) => {
    webNavigate(`?type=${eventHubTypeId}`);
  };

  // 스크롤 초기화
  useEffect(() => {
    if (listRef.current) listRef.current.scrollIntoView();
  }, [eventHubTypeId, listRef]);

  // 탭바 제어
  useEffect(() => {
    const filteredApplyTypes = eventHubTypes.filter(el => el.displayYn === 'Y');
    const newTabInfoData = filteredApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo(newTabInfoData);
  }, [eventHubTypes]);

  useEffect(() => {
    checkSession().then(() => setIsLogin(true));
  }, [checkSession]);

  const renderBanners = (banner: typeof bannerResult) =>
    banner.data.pages.map(page =>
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
      {eventHubTypeId === EVENT_HUB_TYPE.EXPIRED
        ? '종료된 이벤트가 없어요'
        : '진행중인 이벤트가 없어요'}
    </S.EmptyContentContainer>
  );

  const renderEmptyStateForTotal = (eventHubType: number) => (
    <Container style={BANNER_STYLES.container}>
      <S.AspectRatioContainer
        ratio={BANNER_STYLES.bannerRatio}
        style={{ backgroundColor: eventUColor.black4 }}>
        <S.EmptyContentContainerForTotal>
          <S.NoResultIcon style={{ width: 50, opacity: 0.5 }} />
          {eventHubType === EVENT_HUB_TYPE.EXPIRED
            ? '종료된 이벤트가 없어요'
            : '진행중인 이벤트가 없어요'}
        </S.EmptyContentContainerForTotal>
      </S.AspectRatioContainer>
    </Container>
  );

  return (
    <S.PageContainer ref={listRef}>
      <ListTabs
        activeTab={eventHubTypeId}
        tabInfo={tabInfo}
        onClick={handleClickTab}
        tabsWrapperStyle={{ backgroundColor: theme.palette.white.main }}
      />
      <EventListWrap>
        {eventHubTypeId === EVENT_HUB_TYPE.TOTAL && (
          <EventUTypography
            typographyKey="subHeadingB"
            colorKey="black90"
            style={{ lineHeight: '32px', marginBottom: '12px' }}>
            진행 중인 이벤트
          </EventUTypography>
        )}
        <InfiniteScroll useInfiniteQueryResult={bannerResult}>
          {bannerResult.isLoading ? (
            <></>
          ) : bannerResult.data?.pages.length > 0 &&
            bannerResult.data?.pages[0].result?.pagination.total > 0 ? (
            renderBanners(bannerResult)
          ) : eventHubTypeId === EVENT_HUB_TYPE.TOTAL ? (
            renderEmptyStateForTotal(EVENT_HUB_TYPE.INPROGRESS)
          ) : (
            renderEmptyState()
          )}
        </InfiniteScroll>
      </EventListWrap>
      {eventHubTypeId === EVENT_HUB_TYPE.TOTAL && (
        <EventListWrap>
          <EventUTypography
            typographyKey="subHeadingB"
            colorKey="black90"
            style={{ lineHeight: '32px', marginBottom: '12px' }}>
            종료된 이벤트
          </EventUTypography>
          <InfiniteScroll useInfiniteQueryResult={expiredBannerResult}>
            {expiredBannerResult.isLoading ? (
              <></>
            ) : expiredBannerResult.data?.pages.length > 0 &&
              expiredBannerResult.data?.pages[0].result?.pagination.total > 0 ? (
              renderBanners(expiredBannerResult)
            ) : (
              renderEmptyStateForTotal(EVENT_HUB_TYPE.EXPIRED)
            )}
          </InfiniteScroll>
        </EventListWrap>
      )}
    </S.PageContainer>
  );
};

export default EventHubPage;
