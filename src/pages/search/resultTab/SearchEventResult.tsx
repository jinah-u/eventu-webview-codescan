import React from 'react';
import { styled } from '@mui/material';
import { EventCard, InfiniteScroll } from '../../../components';
import { useSearchParams } from 'react-router-dom';
import { SearchOptions } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import dayjs from 'dayjs';
import { useRoute } from '../../../hooks';

const SearchResultListContainer = styled('div')({
  marginTop: '102px',
  padding: '16px 20px 40px',
});
const ResultTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  marginBottom: '20px',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const ResultItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});

const SearchEventResult = () => {
  const navigate = useRoute();

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');

  const searchService = new SearchService();

  const searchEventResults = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'event',
      queryType: 'word',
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
      searchWord: searchWordParam || '',
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const eventResults = useInfiniteQuery({
    queryKey: ['searchEventResults', searchWordParam],
    queryFn: ({ pageParam, queryKey }) => searchEventResults(pageParam),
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

  const goEventDetailPage = (eventId: number) => {
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

  return (
    <SearchResultListContainer>
      <ResultTitle>이벤트</ResultTitle>
      <InfiniteScroll useInfiniteQueryResult={eventResults}>
        {eventResults.data?.pages.map((group: any, index: number) => (
          <ResultItemsWrapper key={index}>
            {group.hits.map((el: any) => {
              const eventData = el._source;
              return (
                <EventCard
                  key={eventData.event_id}
                  // image={eventData.thumbnail_img_url}
                  image={'https://thumb.mt.co.kr/06/2023/12/2023122717243956031_2.jpg'}
                  eventNm={eventData.event_nm}
                  participants={eventData.total_apply_member_cnt || 0}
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
          </ResultItemsWrapper>
        ))}
      </InfiniteScroll>
    </SearchResultListContainer>
  );
};

export default SearchEventResult;
