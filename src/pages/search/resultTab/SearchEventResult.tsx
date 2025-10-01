import { styled } from '@mui/material';
import { EventCard, InfiniteScroll } from '../../../components';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'types';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import EventCardListSkeleton from '../../../components/skeletons/EventCardListSkeleton';
import searchStore from '../../../stores/search.store';
import { PostMessageService } from '../../../services';
import { usePostMessage } from '../../../hooks';

const SearchResultListContainer = styled('div')({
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
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const navigate = useCustomNavigate();

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();

  const { timestamp } = searchStore();

  const searchService = new SearchService();

  const searchEventResults = async (pageParam: number) => {
    logAnalyticsEvent({ eventName: 'search', params: { search_keyword: searchWordParam } });
    const searchOptions: Search.SearchOptions = {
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
      timestamp: timestamp,
      searchWord: searchWordParam || '',
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const eventResults = useInfiniteQuery({
    queryKey: ['searchEventResults', searchWordParam, timestamp],
    queryFn: async ({ pageParam, queryKey }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchEventResults(pageParam);
    },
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

  const { isPending } = eventResults;

  const goEventDetailPage = (eventId: number) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <SearchResultListContainer>
      <ResultTitle>이벤트</ResultTitle>
      {isPending ? (
        <EventCardListSkeleton listSize={3} isSearch />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={eventResults}>
          {eventResults.data?.pages.map((group: any, index: number) => (
            <ResultItemsWrapper key={index}>
              {group.hits.map((el: any) => {
                const eventData = el._source;
                return (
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
                );
              })}
            </ResultItemsWrapper>
          ))}
        </InfiniteScroll>
      )}
    </SearchResultListContainer>
  );
};

export default SearchEventResult;
