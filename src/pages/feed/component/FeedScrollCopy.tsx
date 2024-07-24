import FeedCard from './FeedCard';
import { SearchEventResponse, SearchOptions } from 'Search';
import React, { useEffect, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';
import { feedQuery } from '../../../utils/elasticsearchQuerys';
import { useRoute } from '../../../hooks';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import { EventCard, InfiniteScroll } from '../../../components';
import dayjs from 'dayjs';
import NoEventContainer from '../../../components/lists/NoEventContainer';

const FeedSwiper = styled(Swiper)({
  cssMode: true,
  '.swiper-wrapper': {
    willChange: 'transform',
    '.swiper-slide': { willChange: 'transform' },
  },
});

const FeedScroll = () => {
  const navigate = useRoute();

  const initialIndex = sessionStorage.getItem('feed-viewing-page');

  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [pageLoadNum, setPageLoadNum] = useState({ first: 1, last: 1 });

  const [randomSeed, setRandomSeed] = useState<number>(0);

  const searchService = new SearchService();

  const searchFeedEvents = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'event',
      queryType: 'feedEvent',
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
      randomSeed: 620,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: (pageParam - 1) * 10,
      size: 10,
    });
  };

  const feedEvents = useInfiniteQuery({
    queryKey: ['feedEvents'],
    queryFn: ({ pageParam, queryKey }) => searchFeedEvents(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / 10);
      if (pageLoadNum.last === totalPageLength) {
        return 1;
      } else {
        return pageLoadNum.last + 1;
      }
    },
    getPreviousPageParam: (firstPage, pages) => {
      const totalCnt = firstPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / 10);
      if (pageLoadNum.first === 1) {
        return totalPageLength;
      } else {
        return pageLoadNum.first - 1;
      }
    },
    staleTime: 1000 * 60 * 10,
  });

  useEffect(() => {
    if (!isScrolling && !!feedEvents.data) {
      const totalCnt = feedEvents.data?.pages[0].total.value;
      const totalPageLength = Math.ceil(totalCnt / 10);

      if (
        feedEvents.hasNextPage &&
        !feedEvents.isFetchingNextPage &&
        activeIndex === feedEvents.data?.pages?.reduce((acc, page) => acc + page.hits.length, 0) - 1
      ) {
        feedEvents.fetchNextPage().then(() =>
          setPageLoadNum({
            ...pageLoadNum,
            last: totalPageLength === pageLoadNum.last ? 1 : pageLoadNum.last + 1,
          }),
        );
      }
      if (feedEvents.hasPreviousPage && !feedEvents.isFetchingPreviousPage && activeIndex === 0) {
        const prevCardsLength = feedEvents.data.pages[0].hits.length;
        feedEvents.fetchPreviousPage().then(() => {
          swiperRef.current.slideTo(prevCardsLength + activeIndex, 0);
          setPageLoadNum({
            ...pageLoadNum,
            first: pageLoadNum.first === 1 ? totalPageLength : pageLoadNum.first - 1,
          });
        });
      }
    }
  }, [activeIndex, feedEvents, isScrolling]);

  const goEventDetailPage = (eventId: number) => {
    sessionStorage.setItem('feed-viewing-page', activeIndex.toString());
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };
  console.log(pageLoadNum, activeIndex);
  return (
    <FeedSwiper
      direction="vertical"
      slidesPerView="auto"
      centeredSlides={true}
      spaceBetween={4}
      initialSlide={!!initialIndex ? Number(initialIndex) : 0}
      speed={200}
      cssMode={true}
      onSwiper={swiper => (swiperRef.current = swiper)}
      onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
      onTransitionStart={() => setIsScrolling(true)}
      onTransitionEnd={() => setIsScrolling(false)}
      style={{ height: '100vh' }}>
      <InfiniteScroll useInfiniteQueryResult={feedEvents}>
        {feedEvents.data?.pages?.map((group: any, index: number) => (
          <div key={index}>
            {group.hits.map((el: any) => {
              const eventData = el._source;
              return (
                <SwiperSlide key={`page${index}-${eventData.event_id}`} style={{ height: 'auto' }}>
                  <FeedCard
                    event={eventData}
                    onClick={() => goEventDetailPage(eventData.event_id)}
                  />
                </SwiperSlide>
              );
            })}
          </div>
        ))}
      </InfiniteScroll>
    </FeedSwiper>
  );
};

export default FeedScroll;
