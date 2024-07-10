import FeedCard from './FeedCard';
import { IsShowProps, SearchEventResponse, SearchOptions } from 'Search';
import { styled } from '@mui/material';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EventCard, InfiniteScroll } from '../../../components';
import dayjs from 'dayjs';
import NoEventContainer from '../../../components/lists/NoEventContainer';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import { behavior } from '@testing-library/user-event/event/behavior/registry';

interface FeedScrollProps {
  events?: { [key: number]: SearchEventResponse };
}

const FeedScrollWrapper = styled('div')(({ theme }) => ({
  height: '100vh',
  overflowY: 'scroll',
  scrollSnapType: 'y mandatory',
}));
const FeedCardWrapper = styled('div')({
  scrollSnapAlign: 'center',
  scrollSnapStop: 'always',
});

const FeedScroll = () => {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const cardHeight = ((windowWidth - 16) / 9) * 10 + 84;
  const movingHeight = (cardHeight * 3 - windowHeight) / 2;

  const scrollRef = useRef<HTMLDivElement>(null);

  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [timeoutId, setTimeoutId] = useState<any>(null);
  const [events, setEvents] = useState<(SearchEventResponse | null)[]>([null]);

  const searchService = new SearchService();

  // useLayoutEffect(() => {
  //   scrollRef.current?.scrollTo(0, movingHeight + cardHeight);
  // }, [cardHeight, windowHeight, scrollRef.current]);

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
        'total_apply_member_cnt',
      ],
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: (pageParam - 1) * 20,
      size: 20,
    });
  };

  const endlineEvents = useInfiniteQuery({
    queryKey: ['endlineEvents'],
    queryFn: ({ pageParam, queryKey }) => searchEndlineEvents(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / 20);
      return (pages.length % totalPageLength) + 1;
    },
    getPreviousPageParam: (firstPage, pages) => {
      const totalCnt = firstPage.total.value;
      const totalPageLength = Math.ceil(totalCnt / 20);
      return totalPageLength - ((pages.length - 1) % totalPageLength);
    },
    staleTime: 1000 * 60 * 10,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (timeoutId) clearTimeout(timeoutId);

      isTouching && setIsScrolling(true);

      const newTimeoutId = setTimeout(() => {
        !isTouching && setIsScrolling(false);
      }, 100);

      setTimeoutId(newTimeoutId);
    };

    scrollRef.current?.addEventListener('scroll', handleScroll);
    return () => {
      scrollRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, [isTouching, timeoutId]);

  // useEffect(() => {
  //   const newEvents = endlineEvents.data?.pages[0].hits.map((el: any) => el._source);
  //   if (newEvents && newEvents.length > 0 && scrollRef.current) {
  //     setEvents([null, ...newEvents]);
  //     scrollRef.current?.scrollTo(0, movingHeight + cardHeight);
  //   }
  // }, [endlineEvents.data, cardHeight, windowHeight, scrollRef.current]);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollTop = scrollRef.current?.scrollTop;
      const scrollHeight = scrollRef.current?.scrollHeight;

      if (!isTouching && !isScrolling) {
        if (scrollTop < cardHeight && scrollTop > 0) {
          if (!endlineEvents.isFetchingPreviousPage && endlineEvents.hasPreviousPage) {
            endlineEvents.fetchPreviousPage().then(res => {
              if (!!res.data && res.isSuccess && res.data.pages.length > 0) {
                const prevEvent = events[0];
                setEvents([...res.data.pages[0].hits.map((el: any) => el._source), prevEvent]);
                scrollRef.current?.scrollTo(0, scrollHeight - cardHeight * 2 - movingHeight);
              }
            });
          }
        } else if (
          scrollTop < scrollHeight - cardHeight * 2 &&
          scrollTop > scrollHeight - cardHeight * 3
        ) {
          if (!endlineEvents.isFetchingNextPage && endlineEvents.hasNextPage) {
            endlineEvents.fetchNextPage().then(res => {
              if (!!res.data && res.isSuccess && res.data.pages.length > 0) {
                const prevEvent = events[events.length - 1];
                setEvents([
                  prevEvent,
                  ...res.data.pages[res.data.pages.length - 1].hits.map((el: any) => el._source),
                ]);
                scrollRef.current?.scrollTo(0, movingHeight + cardHeight);
              }
            });
          }
        }
      }

      if (events.length === 1 && events[0] === null && !!endlineEvents.data) {
        setEvents([
          null,
          ...endlineEvents.data.pages[endlineEvents.data.pages.length - 1].hits.map(
            (el: any) => el._source,
          ),
        ]);
        scrollRef.current?.scrollTo(0, movingHeight + cardHeight);
      }

      // if (scrollTop === 0 && !isTouching) {
      //   scrollRef.current?.scrollTo(0, scrollHeight - cardHeight * 2);
      //   scrollRef.current?.scrollTo({
      //     top: scrollHeight - cardHeight * 2 - movingHeight,
      //     behavior: 'smooth',
      //   });
      // }
    }
  }, [isTouching, isScrolling, endlineEvents.data, scrollRef.current]);

  return (
    <FeedScrollWrapper
      ref={scrollRef}
      onTouchStart={() => setIsTouching(true)}
      onTouchEnd={() => setIsTouching(false)}>
      {events.map((event, idx) => (
        <FeedCardWrapper key={idx}>
          <FeedCard event={event} />
        </FeedCardWrapper>
      ))}
    </FeedScrollWrapper>
  );
};

export default FeedScroll;
