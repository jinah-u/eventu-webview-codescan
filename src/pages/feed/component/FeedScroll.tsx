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
  const [eventDatas, setEventDatas] = useState<{ [key: string]: SearchEventResponse[] }>({});
  const [pages, setPages] = useState<{ [key: string]: SearchEventResponse[] }>({});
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
        ],
        size: 10,
        start: (startPoint - 1) * 10,
      })
      .then(response => {
        if (response && response.code === '000000') {
          const newEventDatas = response.result.hits.hits;
          setEventDatas({ ...eventDatas, [`${startPoint}`]: newEventDatas });
          return response.result.hits;
        }
      });

  //초기값 세팅 START
  useEffect(() => {
    updateEvents(1).then(res => {
      const newEventDatas = res.hits;
      const newTotalEventCnt = res.total.value;
      setPages({ '0': newEventDatas });
      setTotalEventCnt(newTotalEventCnt);
    });
  }, []);

  useEffect(() => {
    if (totalEventCnt > 0 && pages['-1'] === undefined) {
      if (totalEventCnt < 10) {
        setPages({ ...pages, '-1': eventDatas['1'] });
      } else {
        const maxPageNum = Math.ceil(totalEventCnt / 10);
        if (maxPageNum > 1 && eventDatas[`${maxPageNum}`] === undefined) {
          updateEvents(maxPageNum).then(res => {
            setTwoPoint({ ...twoPoint, head: maxPageNum });
            setPages({ ...pages, '-1': res.hits });
          });
        }
      }
    } else {
    }
  }, [totalEventCnt, pages]);

  // useEffect(() => {
  //   if (totalEventCnt > 0 && pages['-1'] === undefined) {
  //     if (totalEventCnt < 10) {
  //       setPages({ ...pages, '-1': eventDatas['1'] });
  //     } else {
  //       const maxPageNum = Math.ceil(totalEventCnt / 10);
  //       if (maxPageNum > 1 && eventDatas[`${maxPageNum}`] === undefined) {
  //         updateEvents(maxPageNum).then(res => {
  //           setTwoPoint({ ...twoPoint, head: maxPageNum });
  //           setPages({ ...pages, '-1': res.hits });
  //         });
  //       }
  //     }
  //   }
  // }, [totalEventCnt, pages]);
  //초기값 세팅 END

  // useEffect(() => {
  //   if (totalEventCnt > 0 && !!pages['-1']) {
  //     const viewingPageHead = pages[`${viewingPage.head}`];
  //     const viewingPageTail = pages[`${viewingPage.tail}`];
  //
  //     const maxPageNum = Math.ceil(totalEventCnt / 10);
  //     const pointer = (point: number) =>
  //       point < 1 || point > maxPageNum ? Math.abs(maxPageNum - point) : point;
  //
  //     if (viewingPageHead === undefined || viewingPageHead.length < 10) {
  //       const restLength = 10 - (!!viewingPageHead ? viewingPageHead.length : 0);
  //       let newPage: SearchEventResponse[] = [];
  //
  //       if (totalEventCnt < 10) {
  //         while (newPage.length < restLength) {
  //           newPage.push(...eventDatas['1']);
  //         }
  //       } else {
  //         if (!!eventDatas[`${pointer(twoPoint.head - 1)}`]) {
  //           if (eventDatas[`${pointer(twoPoint.head - 1)}`].length < restLength) {
  //             if (!!eventDatas[`${pointer(twoPoint.head - 2)}`]) {
  //               newPage = [
  //                 ...eventDatas[`${pointer(twoPoint.head - 2)}`],
  //                 ...eventDatas[`${pointer(twoPoint.head - 1)}`],
  //               ];
  //               setTwoPoint({ ...twoPoint, head: pointer(twoPoint.head - 2) });
  //             } else {
  //               updateEvents(twoPoint.head - 2).then(res => {
  //                 newPage = [...res.hits, ...eventDatas[`${pointer(twoPoint.head - 1)}`]];
  //                 setTwoPoint({ ...twoPoint, head: twoPoint.head - 2 });
  //               });
  //             }
  //           } else {
  //             newPage = eventDatas[`${pointer(twoPoint.head - 1)}`];
  //             setTwoPoint({ ...twoPoint, head: pointer(twoPoint.head - 1) });
  //           }
  //         } else {
  //           updateEvents(twoPoint.head - 1).then(res => {
  //             newPage = res.hits;
  //             setTwoPoint({ ...twoPoint, head: twoPoint.head - 1 });
  //           });
  //         }
  //       }
  //       if (!!viewingPageHead) {
  //         setPages({
  //           ...pages,
  //           [viewingPage.head]: [...newPage.slice(newPage.length - restLength), ...viewingPageHead],
  //           [viewingPage.head - 1]: newPage.slice(0, newPage.length - restLength),
  //         });
  //       } else {
  //         setPages({
  //           ...pages,
  //           [viewingPage.head]: newPage.slice(newPage.length - 10),
  //           [viewingPage.head - 1]: newPage.slice(0, newPage.length - 10),
  //         });
  //       }
  //     }
  //     if (viewingPageTail === undefined || viewingPageTail.length < 10) {
  //       const restLength = 10 - (!!viewingPageTail ? viewingPageTail.length : 0);
  //       let newPage: SearchEventResponse[] = [];
  //       if (totalEventCnt < 10) {
  //         while (newPage.length < restLength) {
  //           newPage.push(...eventDatas['1']);
  //         }
  //       } else {
  //         if (!!eventDatas[`${twoPoint.tail + 1}`]) {
  //           if (eventDatas[`${twoPoint.tail + 1}`].length < restLength) {
  //             newPage = [
  //               ...eventDatas[`${twoPoint.tail - 2}`],
  //               ...eventDatas[`${twoPoint.tail - 1}`],
  //             ];
  //             setTwoPoint({ ...twoPoint, tail: twoPoint.tail - 2 });
  //           } else {
  //             newPage = eventDatas[`${twoPoint.tail - 1}`];
  //             setTwoPoint({ ...twoPoint, tail: twoPoint.tail - 1 });
  //           }
  //         } else {
  //           updateEvents(twoPoint.tail - 1).then(res => {
  //             newPage = res.hits;
  //             setTwoPoint({ ...twoPoint, tail: twoPoint.tail - 1 });
  //           });
  //         }
  //       }
  //       if (!!viewingPageHead) {
  //         setPages({
  //           ...pages,
  //           [viewingPage.head]: [...newPage.slice(newPage.length - restLength), ...viewingPageHead],
  //           [viewingPage.head - 1]: newPage.slice(0, newPage.length - restLength),
  //         });
  //       } else {
  //         setPages({
  //           ...pages,
  //           [viewingPage.head]: newPage.slice(newPage.length - 10),
  //           [viewingPage.head - 1]: newPage.slice(0, newPage.length - 10),
  //         });
  //       }
  //     }
  //   }
  // }, [viewingPage, eventDatas, totalEventCnt, pages]);

  return (
    <FeedScrollWrapper ref={scrollRef}>
      {pages[viewingPage.head]?.map((event, idx) => (
        <FeedCardWrapper key={`100${idx}`}>
          <FeedCard />
        </FeedCardWrapper>
      ))}
      {pages[viewingPage.tail]?.map((event, idx) => (
        <FeedCardWrapper key={`200${idx}`}>
          <FeedCard />
        </FeedCardWrapper>
      ))}
    </FeedScrollWrapper>
  );
};

export default FeedScroll;
