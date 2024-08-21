import useSearchQuery from '../../queries/useSearchQuery';
import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import EventUBtn from '../../components/buttons/BasicBtn';
import { Divider, styled } from '@mui/material';
import EventUTypography from '../../components/typography/EventUTypography';
import { EventCard, InfiniteScroll } from '../../components';
import dayjs from 'dayjs';
import NoEventContainer from '../../components/lists/NoEventContainer';
import React, { useEffect, useRef, useState } from 'react';
import { SearchOptions } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../services/searchService';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';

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
  const [searchParams] = useSearchParams();
  const navigate = useCustomNavigate();
  const listContentsRef = useRef<HTMLDivElement>(null);

  const selectedKeywordId = Number(searchParams.get('keywordId')) || 0;

  const [timestamp, setTimestamp] = useState<number>(Date.now());

  const popularKeywords = useSearchQuery.useGetPopularKeywords();
  const searchService = new SearchService();

  // 스크롤 초기화
  useEffect(() => {
    setTimeout(() => window.scrollTo(0, 0), 0);
  }, [selectedKeywordId]);

  // 스크롤 제어
  useEffect(() => {
    // 불러오기
    const xPosition = sessionStorage.getItem(`list-scroll-x`);
    if (!!xPosition) setTimeout(() => listContentsRef.current?.scrollTo(Number(xPosition), 0), 0);

    // 저장
    const handleScroll = () =>
      !!listContentsRef.current &&
      sessionStorage.setItem(`list-scroll-x`, listContentsRef.current.scrollLeft.toString());
    listContentsRef.current?.addEventListener('scroll', handleScroll);

    return () => {
      listContentsRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, [listContentsRef]);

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
      ],
      timestamp: timestamp,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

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
      timestamp: timestamp,
      keywordId: selectedKeywordId,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const popularBrandPrizeEvents = useInfiniteQuery({
    queryKey:
      selectedKeywordId > 0
        ? ['popularBrandPrizeEvents', selectedKeywordId, timestamp]
        : ['endlineEvents', timestamp],
    queryFn: ({ pageParam, queryKey }) =>
      selectedKeywordId > 0 ? searchKindsOfEvents(pageParam) : searchEndlineEvents(pageParam),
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

  const handleClickBrandPrize = (keywordId: number) => {
    if (selectedKeywordId === keywordId) navigate(`/event/popular`);
    else navigate(`/event/popular?keywordId=${keywordId}`);
  };

  const handleMoveToTotal = () => {
    navigate(`/event/popular/total`);
  };

  const goEventDetailPage = (eventId: number) => {
    navigate(`/event/${eventId}`);
  };

  return (
    <PopularBrandPrizeContainer>
      <>
        <ListContents ref={listContentsRef}>
          {popularKeywords.data?.map((popularKeyword, index) => (
            <BrandPrizeItem
              key={popularKeyword.popularKeywordId}
              rank={index + 1}
              title={popularKeyword.keywordNm}
              image={popularKeyword.thumbnailImgUrl}
              textAlign={'left'}
              isRank
              isSelect={selectedKeywordId === popularKeyword.keywordId}
              onClick={() => handleClickBrandPrize(popularKeyword.keywordId)}
            />
          ))}
        </ListContents>
        <BtnContainer>
          <EventUBtn
            buttontype="secondaryOutlineBrand50"
            color="brand50"
            onClick={handleMoveToTotal}>
            인기순위 전체보기
          </EventUBtn>
        </BtnContainer>
      </>
      <DivideLine />
      <InfiniteScroll useInfiniteQueryResult={popularBrandPrizeEvents}>
        {popularBrandPrizeEvents.data?.pages[0].total.value > 0 ? (
          <>
            <TitleWrapper>
              <EventUTypography typographyKey="body1B" colorKey="black90">
                <EventUTypography typographyKey="body1B" colorKey="brand50">
                  {popularBrandPrizeEvents.data?.pages[0].total.value}건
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
          <NoEventContainer minusHeight={228} />
        )}
      </InfiniteScroll>
    </PopularBrandPrizeContainer>
  );
};

export default PopularBrandPrize;
