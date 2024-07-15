import FeedCard from './FeedCard';
import { SearchEventResponse, SearchKeywordResponse, SearchOptions } from 'Search';
import { styled } from '@mui/material';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import useSearchQuery from '../../../queries/useSearchQuery';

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
  const scrollRef = useRef<HTMLDivElement>(null);

  const [twoPoint, setTwoPoint] = useState({ head: 1, tail: 1 });
  const [eventDatas, setEventDatas] = useState<{ [key: number]: SearchEventResponse[] }>({});
  const [pages, setpages] = useState<{ [key: number]: SearchEventResponse[] }>({});
  const [viewingPage, setViewingPage] = useState({ head: -1, tail: 0 });
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const updateEvents = (startPoint: number) =>
    searchQuery
      .mutateAsync({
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
        size: 10,
        start: (startPoint - 1) * 10,
      })
      .then(response => {
        if (response && response.code === '000000') {
          if (!totalEventCnt) {
            setTotalEventCnt(response.result.hits.total.value);
          }
          setEventDatas({ ...eventDatas, [startPoint]: response.result.hits.hits });
        }
      });

  //초기값 세팅 START
  useEffect(() => {
    updateEvents(1);
  }, []);

  useEffect(() => {
    const maxPageNum = Math.ceil(totalEventCnt / 10);
    if (maxPageNum > 1 && eventDatas[maxPageNum] === undefined) {
      updateEvents(maxPageNum).then(() => setTwoPoint({ ...twoPoint, head: maxPageNum }));
    }
  }, [totalEventCnt]);
  //초기값 세팅 END

  // useEffect(() => {
  //   const viewingPageHead = pages[viewingPage.head];
  //   const viewingPageTail = pages[viewingPage.tail];
  //
  //   if (viewingPageHead === undefined || viewingPageHead.length < 10) {
  //   }
  // }, [viewingPage]);

  return (
    <FeedScrollWrapper ref={scrollRef}>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
      <FeedCardWrapper>
        <FeedCard />
      </FeedCardWrapper>
    </FeedScrollWrapper>
  );
};

export default FeedScroll;
