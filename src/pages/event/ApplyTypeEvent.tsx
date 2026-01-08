import { styled } from '@mui/material';
import { EventCard, InfiniteScroll } from '../../components';
import { useEffect, useRef, useState } from 'react';
import { Search } from 'types';
import { SearchService } from '../../services/searchService';
import { useInfiniteQuery } from '@tanstack/react-query';
import EventUTypography from '../../components/typography/EventUTypography';
import ListTabs from '../../components/lists/ListTabs';
import dayjs from 'dayjs';
import NoEventContainer from '../../components/lists/NoEventContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventStore } from '../../stores';
import { useCheckSession } from 'queries/useMemberQuery';
import EventCardListSkeleton from '../../components/skeletons/EventCardListSkeleton';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import AdBanner from 'components/ads/banner';
import React from 'react';
import reactQueryUtil from 'utils/reactQueryUtil';
import { parserUtils } from 'utils';

const EventListContainer = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '12px 20px 20px',
  height: '64px',
});
const TitleCount = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));
const EventListWrapper = styled('div')({
  padding: '0 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const ApplyTypeEvent = () => {
  const PAGE_SIZE = 5;
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  useCheckSession(true);

  const [searchParams] = useSearchParams();
  const navigate = useCustomNavigate();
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
    const sortedApplyTypes = applyTypes.filter(el => el.displayYn === 'Y');
    const newTabInfoData = sortedApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [applyTypes]);

  // 탭 이동 시 infiniteQuery 페이지 초기화
  useEffect(() => {
    return () => {
      reactQueryUtil.resetInfiniteQueryPagination(['applyTypeEvents', applyTypeId, timestamp]);
    };
  }, [applyTypeId, timestamp]);

  const searchKindsOfEvents = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
      index: 'event',
      queryType: 'kindsOfEvent',
      resultColumn: [
        'event_id',
        'event_nm',
        'apply_type_id',
        'apply_type_nm',
        'apply_platform_id',
        'apply_platform_nm',
        'event_start_dt',
        'event_end_dt',
        'keyword_ids',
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
      start,
      size: PAGE_SIZE,
    });
  };

  const applyTypeEvents = useInfiniteQuery({
    queryKey: ['applyTypeEvents', applyTypeId, timestamp],
    queryFn: async ({ pageParam, queryKey }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchKindsOfEvents(pageParam);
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

  const { isLoading } = applyTypeEvents;

  const handleClickTab = (applyTypeId: number) => {
    webNavigate(`/event/apply-type?applyTypeId=${applyTypeId}`);
  };

  const goEventDetailPage = (eventId: number) => {
    logAnalyticsEvent({ eventName: 'click_event', params: { event_id: eventId } });
    navigate(`/event/${eventId}`);
  };

  return (
    <EventListContainer ref={listRef}>
      <ListTabs activeTab={applyTypeId} tabInfo={tabInfo} onClick={handleClickTab} />
      <TitleWrapper>
        <EventUTypography typographyKey="subHeadingB" colorKey="black90">
          <TitleCount>
            {parserUtils.toLimitedString(applyTypeEvents.data?.pages[0].total.value || 0, 9999)}건
          </TitleCount>{' '}
          이벤트
        </EventUTypography>
      </TitleWrapper>
      {isLoading ? (
        <EventCardListSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={applyTypeEvents}>
          {applyTypeEvents.data?.pages[0].total.value > 0 ? (
            <EventListWrapper>
              {applyTypeEvents.data?.pages.map((group: any, index: number) => (
                <EventItemsWrapper key={index}>
                  {group.hits.map((el: any, hitIndex: number) => {
                    const eventData = el._source;
                    return (
                      <React.Fragment key={eventData.event_id}>
                        <EventCard
                          key={eventData.event_id}
                          image={eventData.thumbnail_img_url}
                          eventNm={eventData.event_nm}
                          participants={eventData.total_apply_member_cnt}
                          eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                          prizeList={eventData.keyword_nms?.slice(1, -1).split('],[') || []}
                          eventApplyType={eventData.apply_type_id}
                          eventApplyPlatform={eventData.apply_platform_id}
                          onClick={() => goEventDetailPage(eventData.event_id)}
                        />
                        {hitIndex === 0 && (
                          <AdBanner
                            placementCd="201024"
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
            <NoEventContainer minusHeight={50} />
          )}
        </InfiniteScroll>
      )}
    </EventListContainer>
  );
};

export default ApplyTypeEvent;
