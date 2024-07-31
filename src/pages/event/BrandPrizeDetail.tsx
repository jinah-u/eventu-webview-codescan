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
import BrandPrizeNameTag from '../../components/nameTag/BrandPrizeNameTag';
import useKeywordQuery from '../../queries/useKeywordQuery';
import { useRoute } from '../../hooks';

const NameTagWrapper = styled('div')(({ theme }) => ({
  padding: '20px',
}));
const EventListContainer = styled('div')(({ theme }) => ({
  minHeight: 'calc(100vh - 140px)',
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '12px 20px 20px',
  height: '64px',
});
const EventListWrapper = styled('div')({
  padding: '0 20px 24px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const BrandPrizeDetail = () => {
  const params = useParams();
  const navigate = useRoute();

  const keywordId = Number(params.keywordId);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);

  const keyword = useSearchQuery.useGetKeywordById(keywordId);
  const isInterestKeyword = useKeywordQuery.useGetIsInterestKeywordById(keywordId);
  const eventApplyTypes = useSearchQuery.useGetEventApplyTypes();
  const searchService = new SearchService();
  const keywordQuery = useKeywordQuery.useSetInterestQuery();

  // 스크롤 제어
  useEffect(() => {
    // 불러오기
    const yPosition = sessionStorage.getItem(`list-scroll-detail-${activeTab}`);
    setTimeout(() => window.scrollTo(0, Number(yPosition) || 0), 0);

    const prevActiveTab = sessionStorage.getItem('list-tab-1');
    if (!!prevActiveTab) {
      setActiveTab(Number(prevActiveTab));
      sessionStorage.removeItem('list-tab-1');
    }

    // 저장
    const handleScroll = () =>
      sessionStorage.setItem(`list-scroll-detail-${activeTab}`, window.scrollY.toString());
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  // 탭바 제어
  useEffect(() => {
    const newTabInfoData = eventApplyTypes.data?.map(el => {
      return {
        text: el.eventApplyTypeNm,
        value: el.eventApplyTypeId,
      };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [eventApplyTypes.data]);

  const searchKindsOfEvents = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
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
    queryKey: ['brandPrizeEvents', activeTab, keywordId],
    queryFn: ({ pageParam, queryKey }) => searchKindsOfEvents(pageParam),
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

  const handleClickSubscribeButton = () => {
    keywordQuery
      .mutateAsync({
        keywordId: keywordId,
        isInterest: isInterestKeyword.data?.interestYn !== 'Y',
      })
      .then(response => {
        // if (response && response.code === '000000') isInterestKeyword.refetch();
        isInterestKeyword.refetch();
      });
  };

  const goEventDetailPage = (eventId: number) => {
    sessionStorage.setItem('list-tab-1', activeTab.toString());
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

  return (
    <>
      <NameTagWrapper>
        <BrandPrizeNameTag
          imageUrl={keyword.data?.thumbnailImageUrl || ''}
          subTitle={keyword.data?.keywordCategoryNm || ''}
          title={keyword.data?.keywordNm || ''}
          subscribed={isInterestKeyword.data?.interestYn === 'Y'}
          onClickButton={() => handleClickSubscribeButton()}
        />
      </NameTagWrapper>
      <EventListContainer>
        <ListTabs activeTab={activeTab} setActiveTab={setActiveTab} tabInfo={tabInfo} />
        <InfiniteScroll useInfiniteQueryResult={brandPrizeEvents}>
          {brandPrizeEvents.data?.pages[0].total.value > 0 ? (
            <>
              <TitleWrapper>
                <EventUTypography typographyKey="body1B" colorKey="black90">
                  <EventUTypography typographyKey="body1B" colorKey="brand50">
                    {brandPrizeEvents.data?.pages[0].total.value}건
                  </EventUTypography>{' '}
                  이벤트
                </EventUTypography>
              </TitleWrapper>
              <EventListWrapper>
                {brandPrizeEvents.data?.pages.map((group: any, index: number) => (
                  <EventItemsWrapper key={index}>
                    {group.hits.map((el: any) => {
                      const eventData = el._source;
                      return (
                        <EventCard
                          key={eventData.event_id}
                          image={eventData.thumbnail_img_url}
                          eventNm={eventData.event_nm}
                          participants={0}
                          eventEndDt={dayjs.unix(eventData.event_end_dt || 0)}
                          prizeList={[
                            eventData.apply_platform_nm || '',
                            ...(eventData.keyword_nms?.replace(/[\[\]]/g, '').split(',') || []),
                            eventData.apply_type_nm || '',
                          ]}
                          eventApplyType={0}
                          onClick={() => goEventDetailPage(eventData.event_id)}
                        />
                      );
                    })}
                  </EventItemsWrapper>
                ))}
              </EventListWrapper>
            </>
          ) : (
            <NoEventContainer minusHeight={190} />
          )}
        </InfiniteScroll>
      </EventListContainer>
    </>
  );
};

export default BrandPrizeDetail;
