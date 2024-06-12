// TODO: 마감임박 이벤트 페이지 작업자 : 이나영
import ListTabs from '../../components/lists/ListTabs';
import EventUTypography from '../../components/typography/EventUTypography';
import { styled } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { SearchService } from '../../services/searchService';
import { SearchOptions } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import { EventCard, InfiniteScroll } from '../../components';
import dayjs from 'dayjs';
import useSearchQuery from '../../queries/useSearchQuery';

interface TabInfoItem {
  text: string;
  value: number;
  count?: number;
}

const EndlineEventWrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  padding: '16px 20px 0px',
});
const EventListWrapper = styled(InfiniteScroll)({
  padding: '0 20px 40px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
});

const EndlineEvent = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);

  const eventApplyTypes = useSearchQuery.useGetEndlineEventApplyTypes();

  const searchService = new SearchService();

  // 스크롤 제어 [start]
  useEffect(() => {
    const handleScroll = () =>
      sessionStorage.setItem(`search-result-${activeTab}`, window.scrollY.toString());

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  useEffect(() => {
    const yPosition = sessionStorage.getItem(`search-result-${activeTab}`);
    if (!!yPosition) window.scrollTo(0, Number(yPosition));
  }, [activeTab]);
  // 스크롤 제어 [end]

  useEffect(() => {
    const newTabInfoData = eventApplyTypes.data?.map(el => {
      return { text: el.eventApplyTypeNm, value: el.eventApplyTypeId, count: el.eventCnt };
    });
    newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [eventApplyTypes.data]);

  const searchEndlineEvents = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'event',
      queryType: 'endline',
      resultColumn: [
        'event_id',
        'event_nm',
        'apply_type_id',
        'apply_type_nm',
        'apply_platform_id',
        'apply_platform_nm',
        'event_start_dt',
        'event_end_dt',
        'keyword_id',
        'keyword_nm',
        'thumbnail_img_url',
        'total_apply_member_cnt',
      ],
      applyTypeId: activeTab,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const endlineEvents = useInfiniteQuery({
    queryKey: ['searchEndlineEvents', activeTab],
    queryFn: ({ pageParam, queryKey }) => searchEndlineEvents(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      if (totalEventCnt === 0) setTotalEventCnt(totalCnt);
      const totalPageLength = totalCnt <= 20 ? 1 : Math.floor(totalCnt / 10);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });

  return (
    <EndlineEventWrapper>
      <TitleWrapper>
        <EventUTypography typographyKey="body1B" colorKey="black90">
          <EventUTypography typographyKey="body1B" colorKey="brand50">
            {totalEventCnt}건
          </EventUTypography>{' '}
          이벤트
        </EventUTypography>
      </TitleWrapper>
      <ListTabs activeTab={activeTab} setActiveTab={setActiveTab} tabInfo={tabInfo} />
      <EventListWrapper useInfiniteQueryResult={endlineEvents}>
        <EventItemsWrapper>
          {endlineEvents.data?.pages.map((group: any, index: number) => (
            <EventItemsWrapper key={index}>
              {group.hits.map((el: any) => {
                const eventData = el._source;
                return (
                  <EventCard
                    key={eventData.event_id}
                    // image={eventData.thumbnail_img_url}
                    image={'https://thumb.mt.co.kr/06/2023/12/2023122717243956031_2.jpg'}
                    eventNm={eventData.event_nm}
                    paticipants={eventData.total_apply_member_cnt || 0}
                    eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                    prizeList={[
                      eventData.apply_platform_nm || '',
                      eventData.keyword_nm || '',
                      eventData.apply_type_nm || '',
                    ]}
                    eventApplyType={0}
                    onClick={() => alert('event card click')}
                  />
                );
              })}
            </EventItemsWrapper>
          ))}
        </EventItemsWrapper>
      </EventListWrapper>
    </EndlineEventWrapper>
  );
};

export default EndlineEvent;
