// TODO: 브랜드 경품 상세 페이지
import { styled } from '@mui/material';
import { EventCard, InfiniteScroll } from '../../components';
import React, { useEffect, useState } from 'react';
import { SearchOptions, TabInfoItem } from 'Search';
import useSearchQuery from '../../queries/useSearchQuery';
import { SearchService } from '../../services/searchService';
import { useInfiniteQuery } from '@tanstack/react-query';
import EventUTypography from '../../components/typography/EventUTypography';
import ListTabs from '../../components/lists/ListTabs';
import dayjs from 'dayjs';
import NoEventContainer from '../../components/lists/NoEventContainer';
import { useParams } from 'react-router-dom';

const BrandPrizeEventWrapper = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '12px 20px 20px',
  height: '64px',
});
const EventListWrapper = styled(InfiniteScroll)({
  padding: '0 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const BrandPrizeDetail = () => {
  const params = useParams();
  const keywordId = Number(params.keywordId);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);

  const eventApplyTypes = useSearchQuery.useGetEventApplyTypes(keywordId);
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
    if (!!yPosition) setTimeout(() => window.scrollTo(0, Number(yPosition)), 0);
  }, [activeTab]);
  // 스크롤 제어 [end]

  // 탭바 제어
  useEffect(() => {
    const newTabInfoData = eventApplyTypes.data?.map(el => {
      return {
        text: el.eventApplyTypeNm,
        value: el.eventApplyTypeId,
        count: el.eventCnt || 0,
      };
    });
    const eventCntSum = newTabInfoData
      ?.map(el => el.count || 0)
      ?.reduce((acc, cur) => acc + cur, 0);
    !!newTabInfoData &&
      setTabInfo([{ text: '전체', value: 0, count: eventCntSum }, ...newTabInfoData]);
  }, [eventApplyTypes.data]);

  // 이벤트 수 표기
  useEffect(() => {
    const newTotalEventCnt = tabInfo.filter(el => el.value === activeTab)[0].count;
    setTotalEventCnt(newTotalEventCnt || 0);
  }, [activeTab, tabInfo]);

  const searchBrandPrizeEvents = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'event',
      queryType: 'brandPrizeEvent',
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
      keywordId: keywordId,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const brandPrizeEvents = useInfiniteQuery({
    queryKey: ['searchBrandPrizeEvents', activeTab, keywordId],
    queryFn: ({ pageParam, queryKey }) => searchBrandPrizeEvents(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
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
    <BrandPrizeEventWrapper>
      {/* 브랜드/경품 정보 */}
      <div style={{ height: '140px', backgroundColor: 'gray' }} />
      <ListTabs activeTab={activeTab} setActiveTab={setActiveTab} tabInfo={tabInfo} />
      <TitleWrapper>
        <EventUTypography typographyKey="body1B" colorKey="black90">
          <EventUTypography typographyKey="body1B" colorKey="brand50">
            {totalEventCnt}건
          </EventUTypography>{' '}
          이벤트
        </EventUTypography>
      </TitleWrapper>
      {totalEventCnt > 0 ? (
        <EventListWrapper useInfiniteQueryResult={brandPrizeEvents}>
          {brandPrizeEvents.data?.pages.map((group: any, index: number) => (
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
        </EventListWrapper>
      ) : (
        <NoEventContainer minusHeight={190} />
      )}
    </BrandPrizeEventWrapper>
  );
};

export default BrandPrizeDetail;
