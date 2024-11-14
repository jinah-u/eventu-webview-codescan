import useSearchQuery from '../../queries/useSearchQuery';
import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import EventUBtn from '../../components/buttons/BasicBtn';
import { Divider, styled } from '@mui/material';
import EventUTypography from '../../components/typography/EventUTypography';
import { EventCard, InfiniteScroll } from '../../components';
import dayjs from 'dayjs';
import NoEventContainer from '../../components/lists/NoEventContainer';
import { useEffect, useRef, useState } from 'react';
import { Search } from 'types';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../services/searchService';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';
import TrackingService from '../../services/trackingService';
import dateTimeUtils from '../../utils/dateTimeUtils';
import { eventStore } from 'stores';
import { useCheckSession } from 'queries/useMemberQuery';
import { useAppStorage } from '../../hooks';
import useVisibilityChange from '../../hooks/useVisibilityChange.hook';

const PopularBrandPrizeContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
  minHeight: '100vh',
}));
const ListContents = styled('div')({
  display: 'flex',
  padding: '20px',
  gap: 10,
  overflow: 'scroll',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});
const BtnContainer = styled('div')({ textAlign: 'center' });
const MoveTotalBtn = styled(EventUBtn)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  ':hover': {
    backgroundColor: theme.palette.white.main,
  },
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  padding: '0px 20px 20px',
  height: '64px',
});
const EventListWrapper = styled('div')({
  padding: '0 20px 65px',
});
const EventItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '16px',
  marginBottom: '16px',
});
const DivideLine = styled(Divider)({
  borderWidth: '4px',
});

const PopularBrandPrize = () => {
  // 로그인 여부 확인
  useCheckSession(true);

  const navigate = useCustomNavigate();
  const { keywordCategories } = eventStore();
  const { getItem, setItem, removeItem } = useAppStorage();
  const { visibleCount } = useVisibilityChange({});

  const todayNineAm = dayjs().set('hour', 9).set('minute', 0).set('second', 0);
  const isBefore = dayjs().isBefore(todayNineAm);

  const [timestamp] = useState<number>(Date.now());
  const [selectedKeywordId, setSelectedKeywordId] = useState(0);

  const brandPrizeRef = useRef<HTMLDivElement>(null);

  const popularKeywords = useSearchQuery.useGetPopularKeywords(
    dateTimeUtils.dashedYYYYMMDD(todayNineAm.add(isBefore ? -1 : 0, 'day')),
  );
  const searchService = new SearchService();
  const trackingService = new TrackingService();

  useEffect(() => {
    const localStorageId = localStorage.getItem('popular-total');
    if (!!localStorageId && Number(localStorageId) > 0) {
      setSelectedKeywordId(Number(localStorageId));
      localStorage.removeItem('popular-total');
    } else {
      getItem('popularTotal').then(res => {
        if (!!res && Number(res) > 0) {
          setSelectedKeywordId(Number(res));
          removeItem('popularTotal');
        }
      });
    }
  }, [visibleCount]);

  useEffect(() => {
    if (selectedKeywordId > 0 && !!brandPrizeRef.current && !!popularKeywords.data)
      brandPrizeRef.current.scrollTo({
        top: 0,
        left: 110 * popularKeywords.data.map(el => el.keywordId).indexOf(selectedKeywordId),
        behavior: 'smooth',
      });
  }, [selectedKeywordId, brandPrizeRef, popularKeywords]);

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
      keywordId: selectedKeywordId,
    };
    const start = pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10;
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: start,
      size: pageParam === 1 ? 20 : start === 9990 ? 9 : 10,
    });
  };

  const popularBrandPrizeEvents = useInfiniteQuery({
    queryKey: ['popularBrandPrizeEvents', selectedKeywordId, timestamp],
    queryFn: async ({ pageParam, queryKey }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchKindsOfEvents(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = totalCnt <= 20 ? 1 : Math.ceil(Math.min(totalCnt, 9999) / 10) - 1;
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
    enabled: !!popularKeywords.data,
  });

  const handleClickBrandPrize = (keywordId: number) => {
    if (selectedKeywordId !== keywordId) {
      const cur = `/event/popular${selectedKeywordId > 0 ? `?keywordId=${selectedKeywordId}` : ''}`;
      const to = `/event/popular?keywordId=${keywordId}`;
      trackingService.track({ cur: cur, to: to });
      setSelectedKeywordId(keywordId);
    }
  };

  const handleMoveToTotal = () => {
    setItem('popularTotal', selectedKeywordId.toString()).then(() => {
      navigate(`/event/popular/total?isStack=1`);
    });
  };

  const goEventDetailPage = (eventId: number) => {
    setItem('popularTotal', selectedKeywordId.toString()).then(() => {
      navigate(`/event/${eventId}`);
    });
  };

  return (
    <PopularBrandPrizeContainer>
      <>
        <ListContents ref={brandPrizeRef}>
          {popularKeywords.data?.map((popularKeyword, index) => (
            <BrandPrizeItem
              key={popularKeyword.popularKeywordId}
              rank={index + 1}
              title={popularKeyword.keywordNm}
              image={
                popularKeyword.thumbnailImgUrl ||
                keywordCategories.find(
                  ({ keywordCategoryId }) => keywordCategoryId === popularKeyword.keywordCategoryId,
                )?.categoryImageUrl
              }
              textAlign={'left'}
              isRank
              isSelect={selectedKeywordId === popularKeyword.keywordId}
              onClick={() => handleClickBrandPrize(popularKeyword.keywordId)}
              width="100px"
            />
          ))}
        </ListContents>
        <BtnContainer>
          <MoveTotalBtn
            buttontype="secondaryOutlineBrand50"
            color="brand50"
            onClick={handleMoveToTotal}>
            인기순위 전체보기
          </MoveTotalBtn>
        </BtnContainer>
      </>
      <DivideLine />
      <InfiniteScroll useInfiniteQueryResult={popularBrandPrizeEvents}>
        {popularBrandPrizeEvents.data?.pages[0].total.value > 0 ? (
          <>
            <TitleWrapper>
              <EventUTypography typographyKey="body1B" colorKey="black90">
                <EventUTypography typographyKey="body1B" colorKey="brand50">
                  {Math.min(popularBrandPrizeEvents.data?.pages[0].total.value, 9999) || 0}건
                </EventUTypography>{' '}
                이벤트
              </EventUTypography>
            </TitleWrapper>
            <EventListWrapper>
              {popularBrandPrizeEvents.data?.pages.map((group: any, index: number) => (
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
          </>
        ) : (
          <NoEventContainer minusHeight={228} />
        )}
      </InfiniteScroll>
    </PopularBrandPrizeContainer>
  );
};

export default PopularBrandPrize;
