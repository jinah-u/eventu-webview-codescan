import ListTabs from 'components/lists/ListTabs';
import EventUTypography from 'components/typography/EventUTypography';
import { styled } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { SearchService } from 'services/searchService';
import { Search } from 'types';
import { useInfiniteQuery } from '@tanstack/react-query';
import { EventCard, InfiniteScroll } from '../../components';
import dayjs from 'dayjs';
import NoEventContainer from 'components/lists/NoEventContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventStore } from 'stores';
import EventCardListSkeleton from 'components/skeletons/EventCardListSkeleton';
import { useCheckSession } from 'queries/useMemberQuery';
import endlineTopBanner from 'assets/images/banners/endline_top_banner.png';
import AspectRatioImage from 'components/image/AspectRatioImage';
import React from 'react';
import AdBanner from 'components/ads/banner';
import { PostMessageService } from '../../services';
import { usePostMessage } from '../../hooks';
import reactQueryUtil from 'utils/reactQueryUtil';
import { parserUtils } from 'utils';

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
const TitleCount = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const EventListWrapper = styled('div')({
  padding: '7px 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const EndlineEvent = () => {
  const PAGE_SIZE = 5;
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  // 로그인 여부 확인
  useCheckSession(true);

  const navigate = useCustomNavigate();
  const [searchParams] = useSearchParams();
  const webNavigate = useNavigate();

  const applyTypeId = Number(searchParams.get('applyTypeId')) || 0;

  const [tabInfo, setTabInfo] = useState<Search.TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [timestamp] = useState<number>(Date.now());

  const { applyTypes } = eventStore();

  const searchService = new SearchService();

  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤 초기화
  useEffect(() => {
    if (listRef.current) listRef.current.scrollIntoView();
  }, [applyTypeId, listRef]);

  // 탭바 제어
  useEffect(() => {
    const filteredApplyTypes = applyTypes.filter(el => el.displayYn === 'Y');
    const newTabInfoData = filteredApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [applyTypes]);

  // 탭 이동 시 infiniteQuery 페이지 초기화
  useEffect(() => {
    reactQueryUtil.resetInfiniteQueryPagination(['endlineEvents', applyTypeId, timestamp]);
  }, [applyTypeId, timestamp]);

  const searchEndlineEvents = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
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
    const start = (pageParam - 1) * PAGE_SIZE;
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: start,
      size: PAGE_SIZE,
    });
  };

  const endlineEvents = useInfiniteQuery({
    queryKey: ['endlineEvents', applyTypeId, timestamp],
    queryFn: async ({ pageParam, queryKey }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchEndlineEvents(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / PAGE_SIZE);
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

  const goEventDetailPage = (eventId: number, eventNm: string) => {
    logAnalyticsEvent({ eventName: 'click_event', params: { event_id: eventId } });
    navigate(`/event/${eventId}`);
  };

  return (
    <EndlineEventContainer ref={listRef}>
      <AspectRatioImage ratio={{ x: 360, y: 124 }} src={endlineTopBanner} />
      <TitleWrapper>
        <EventUTypography typographyKey="subHeadingB" colorKey="black90">
          <TitleCount>
            {parserUtils.toLimitedString(endlineEvents.data?.pages[0].total.value || 0, 9999)}건
          </TitleCount>{' '}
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
                  {group.hits.map((el: any, hitIndex: number) => {
                    const eventData = el._source;
                    return (
                      <React.Fragment key={eventData.event_id}>
                        <EventCard
                          image={eventData.thumbnail_img_url}
                          eventNm={eventData.event_nm}
                          participants={eventData.total_apply_member_cnt}
                          eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                          prizeList={eventData.keyword_nms?.slice(1, -1).split('],[') || []}
                          eventApplyType={eventData.apply_type_id}
                          eventApplyPlatform={eventData.apply_platform_id}
                          onClick={() => goEventDetailPage(eventData.event_id, eventData.event_nm)}
                        />
                        {hitIndex === 0 && (
                          <AdBanner
                            placementCd="201021"
                            sspVariant="nameTag"
                            style={{ borderRadius: 20, overflow: 'hidden' }}
                          />
                        )}
                      </React.Fragment>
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
