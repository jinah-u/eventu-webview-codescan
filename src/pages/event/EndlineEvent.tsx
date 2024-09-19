// TODO: 마감임박 이벤트 페이지 작업자 : 이나영
import ListTabs from '../../components/lists/ListTabs';
import EventUTypography from '../../components/typography/EventUTypography';
import { styled } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { SearchService } from '../../services/searchService';
import { SearchOptions, TabInfoItem } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import { EventCard, InfiniteScroll } from '../../components';
import dayjs from 'dayjs';
import NoEventContainer from '../../components/lists/NoEventContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import BaseBanner from '../../components/banners/BaseBanner';
import { useCheckSession, useCheckSessionWithoutIntercept } from '../../queries/useMemberQuery';
import { useGetBanner } from '../../queries/useBannerrQuery';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventStore } from '../../stores';
import EventCardListSkeleton from '../../components/skeletons/EventCardListSkeleton';
import TopBannerSkeleton from '../../components/skeletons/TopBannerSkeleton';

const EndlineEventContainer = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '16px 20px 7px',
  height: '55px',
});
const EventListWrapper = styled('div')({
  padding: '7px 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const EndlineEvent = () => {
  const checkSession = useCheckSession(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const { data: bannerData } = useGetBanner('201007', isLogin, !checkSession.isLoading);
  const navigate = useCustomNavigate();
  const [searchParams] = useSearchParams();
  const webNavigate = useNavigate();

  const applyTypeId = Number(searchParams.get('applyTypeId')) || 0;

  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [timestamp, setTimestamp] = useState<number>(Date.now());

  const { applyTypes } = eventStore();

  const searchService = new SearchService();

  // 스크롤 초기화
  useEffect(() => {
    setTimeout(() => window.scrollTo(0, 0), 0);
  }, [applyTypeId]);

  // 탭바 제어
  useEffect(() => {
    const sortedApplyTypes = applyTypes
      .filter(el => el.displayYn === 'Y')
      .sort((a, b) => b.displayOrder - a.displayOrder);
    const newTabInfoData = sortedApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [applyTypes]);

  const searchEndlineEvents = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'event',
      queryType: 'endlineEvent',
      resultColumn: [
        'event_id',
        'event_nm',
        'apply_type_id',
        'apply_type_nm',
        'apply_platform_id',
        'apply_platform_nm',
        'event_start_dt',
        'event_end_dt',
        'keyword_nms',
        'thumbnail_img_url',
        'total_apply_member_cnt',
      ],
      timestamp: timestamp,
      applyTypeId: applyTypeId,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const endlineEvents = useInfiniteQuery({
    queryKey: ['endlineEvents', applyTypeId, timestamp],
    queryFn: ({ pageParam, queryKey }) => searchEndlineEvents(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = totalCnt <= 20 ? 1 : Math.ceil(totalCnt / 10);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });
  const { isLoading } = endlineEvents;
  const handleClickTab = (applyTypeId: number) => {
    webNavigate(`/event/endline?applyTypeId=${applyTypeId}`);
  };

  const goEventDetailPage = (eventId: number) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <EndlineEventContainer>
      {isLoading ? (
        <TopBannerSkeleton />
      ) : (
        <BaseBanner
          bannerInfo={[
            {
              bannerId: 0,
              bannerNm: '',
              bannerTypeCd: '',
              linkUrl: '/',
              orderNum: 0,
              bannerImgUrl: 'https://dev-bimg.eventu.co.kr/images/banner/temp/temp.gif',
            },
          ]}
          ratio={{ x: 360, y: 124 }}
        />
      )}
      <TitleWrapper>
        <EventUTypography typographyKey="body1B" colorKey="black90">
          <EventUTypography typographyKey="body1B" colorKey="brand50">
            {endlineEvents.data?.pages[0].total.value || 0}건
          </EventUTypography>{' '}
          이벤트
        </EventUTypography>
      </TitleWrapper>
      <ListTabs activeTab={applyTypeId} tabInfo={tabInfo} onClick={handleClickTab} />
      {isLoading ? (
        <EventCardListSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={endlineEvents}>
          {endlineEvents.data?.pages[0].total.value > 0 ? (
            <EventListWrapper>
              {endlineEvents.data?.pages.map((group: any, index: number) => (
                <EventItemsWrapper key={index}>
                  {group.hits.map((el: any) => {
                    const eventData = el._source;
                    return (
                      <EventCard
                        key={eventData.event_id}
                        image={eventData.thumbnail_img_url}
                        eventNm={eventData.event_nm}
                        participants={eventData.total_apply_member_cnt}
                        eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                        prizeList={eventData.keyword_nms?.replace(/[\[\]]/g, '').split(',') || []}
                        eventApplyType={eventData.apply_type_id}
                        eventApplyPlatform={eventData.apply_platform_id}
                        onClick={() => goEventDetailPage(eventData.event_id)}
                      />
                    );
                  })}
                </EventItemsWrapper>
              ))}
            </EventListWrapper>
          ) : (
            <NoEventContainer minusHeight={229} />
          )}
        </InfiniteScroll>
      )}
    </EndlineEventContainer>
  );
};

export default EndlineEvent;
