import * as S from './EventHub.style';
import { useGetBannerInfinte } from '../../queries/useBannerrQuery';
import BaseBanner from '../../components/banners/BaseBanner';
import { InfiniteScroll } from '../../components';
import { useCheckSessionM } from '../../queries/useMemberQuery';
import { useEffect, useRef, useState } from 'react';
import ListTabs from '../../components/lists/ListTabs';
import { eventStore } from 'stores';
import { Search } from '../../types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { EventListWrap } from './EventHub.style';
import { useTheme } from '@mui/material';
import { EVENT_HUB_TYPE } from '../../constants/eventHub';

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
  const bannerResult = useGetBannerInfinte('201013', eventHubTypeId, isLogin, isLogin);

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

  const renderBanners = () =>
    bannerResult.data.pages.map(page =>
      page.result.list.map(banner => (
        <S.BannerWrapper key={banner.bannerId}>
          <BaseBanner
            ratio={BANNER_STYLES.bannerRatio}
            isOverlay={eventHubTypeId === EVENT_HUB_TYPE.EXPIRED}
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
    <S.PageContainer ref={listRef}>
      <ListTabs
        activeTab={eventHubTypeId}
        tabInfo={tabInfo}
        onClick={handleClickTab}
        tabsWrapperStyle={{ backgroundColor: theme.palette.white.main }}
        tabBtnStyle={{
          fontSize: theme.typography.body1.fontSize,
          fontWeight: theme.typography.body1.fontWeight,
          fontFamily: theme.typography.body1.fontFamily,
        }}
      />
      <InfiniteScroll useInfiniteQueryResult={bannerResult}>
        <EventListWrap>
          {bannerResult.isLoading ? (
            <></>
          ) : bannerResult.data?.pages.length > 0 &&
            bannerResult.data?.pages[0].result?.pagination.total > 0 ? (
            renderBanners()
          ) : (
            renderEmptyState()
          )}
        </EventListWrap>
      </InfiniteScroll>
    </S.PageContainer>
  );
};

export default EventHubPage;
