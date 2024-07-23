import FeedCard from './FeedCard';
import { SearchEventResponse } from 'Search';
import React, { useEffect, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';

const FeedSwiper = styled(Swiper)({
  '.swiper-wrapper': {
    willChange: 'transform',
    '.swiper-slide': { willChange: 'transform' },
  },
});

const FeedScroll = () => {
  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  const [twoPoint, setTwoPoint] = useState({ head: 1, tail: 1 });
  const [eventDatas, setEventDatas] = useState<{ [key: string]: SearchEventResponse[] }>({});
  const [pages, setPages] = useState<{ [key: string]: SearchEventResponse[] }>({});
  const [viewingPage, setViewingPage] = useState({ head: -1, tail: 0 });
  const [viewingEvents, setViewingEvents] = useState<SearchEventResponse[]>([]);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<string | null>(null);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const updateEvents = (startPoint: number) =>
    searchQuery
      .mutateAsync({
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
          'keyword_nms',
          'thumbnail_img_url',
        ],
        size: 10,
        start: (startPoint - 1) * 10,
        applyTypeId: 0,
        keywordId: 0,
      })
      .then(response => {
        if (response && response.code === '000000') {
          const newEventDatas = response.result.hits.hits.map((el: any) => el._source);
          setEventDatas({ ...eventDatas, [`${startPoint}`]: newEventDatas });
          return response.result.hits;
        }
      });

  //초기값 세팅
  useEffect(() => {
    updateEvents(1).then(res => {
      const newEventDatas = res.hits.map((el: any) => el._source);
      const newTotalEventCnt = res.total.value;
      setPages({ '0': newEventDatas });
      setTotalEventCnt(newTotalEventCnt);
    });
  }, []);

  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`];
    const secondPage = pages[`${viewingPage.tail}`];

    const maxPageNum = Math.ceil(totalEventCnt / 10);
    const pointer = (point: number) =>
      point < 1 || point > maxPageNum ? Math.abs(maxPageNum - point) : point;

    const makePageDatas = (direction: string) => {
      const curPage = direction === 'up' ? firstPage : secondPage;
      const curPoint = direction === 'up' ? twoPoint.head : twoPoint.tail;
      const nextPoint = curPoint + (direction === 'up' ? -1 : 1);
      const curViewingPage = direction === 'up' ? viewingPage.head : viewingPage.tail;
      const nextViewingPage = curViewingPage + (direction === 'up' ? -1 : 1);

      if (curPage === undefined || curPage.length < 10) {
        let newPageDatas: SearchEventResponse[] = !!curPage ? [...curPage] : [];

        if (totalEventCnt < 10) {
          const stack = [];
          while (stack.length < 10) {
            stack.push(...eventDatas['1']);
          }
          if (direction === 'up') newPageDatas = [...stack, ...newPageDatas];
          else newPageDatas = [...newPageDatas, ...stack];
        } else {
          const existDatas = eventDatas[`${pointer(nextPoint)}`];
          if (!!existDatas) {
            if (direction === 'up') {
              newPageDatas = [...existDatas, ...newPageDatas];
              setTwoPoint({ ...twoPoint, head: pointer(nextPoint) });
            } else {
              newPageDatas = [...newPageDatas, ...existDatas];
              setTwoPoint({ ...twoPoint, tail: pointer(nextPoint) });
            }
          }
        }

        if (newPageDatas.length > (!!curPage ? curPage.length : 0)) {
          if (direction === 'up') {
            setPages({
              ...pages,
              [`${nextViewingPage}`]: newPageDatas.slice(0, newPageDatas.length - 10),
              [`${curViewingPage}`]: newPageDatas.slice(newPageDatas.length - 10),
            });
          } else {
            setPages({
              ...pages,
              [`${curViewingPage}`]: newPageDatas.slice(0, 10),
              [`${nextViewingPage}`]: newPageDatas.slice(10),
            });
          }
        } else {
          updateEvents(pointer(nextPoint)).then(res => {
            let addedDatas = [];
            if (direction === 'up') {
              addedDatas = [...res.hits.map((el: any) => el._source), ...newPageDatas];
              setTwoPoint({ ...twoPoint, head: pointer(nextPoint) });
              setPages({
                ...pages,
                [`${nextViewingPage}`]: addedDatas.slice(0, addedDatas.length - 10),
                [`${curViewingPage}`]: addedDatas.slice(addedDatas.length - 10),
              });
            } else {
              addedDatas = [...newPageDatas, ...res.hits.map((el: any) => el._source)];
              setTwoPoint({ ...twoPoint, tail: pointer(nextPoint) });
              setPages({
                ...pages,
                [`${curViewingPage}`]: addedDatas.slice(0, 10),
                [`${nextViewingPage}`]: addedDatas.slice(10),
              });
            }
          });
        }
      }
    };

    if (totalEventCnt > 0) {
      makePageDatas('up');
      makePageDatas('down');
    }
  }, [totalEventCnt, viewingPage, pages]);

  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`];
    const secondPage = pages[`${viewingPage.tail}`];

    if (firstPage?.length >= 10 && secondPage?.length >= 10) {
      if (scrollDirection === 'up') {
        if (activeIndex <= 1 || activeIndex >= 18) {
          setViewingEvents([...secondPage, ...secondPage]);
          swiperRef.current.slideTo(activeIndex + 10, 0);
        }
        setViewingEvents([...firstPage, ...secondPage]);
      } else {
        if (activeIndex <= 1 || activeIndex >= 18) {
          setViewingEvents([...firstPage, ...firstPage]);
          swiperRef.current.slideTo(activeIndex - 10, 0);
        }
        setViewingEvents([...firstPage, ...secondPage]);
      }
      setScrollDirection(null);
    }
  }, [pages, viewingPage]);

  // 스크롤 제어
  useEffect(() => {
    if (!isScrolling) {
      if (activeIndex <= 1) {
        setScrollDirection('up');
        setViewingPage({ head: viewingPage.head - 1, tail: viewingPage.tail - 1 });
      }
      if (activeIndex >= 18) {
        setScrollDirection('down');
        setViewingPage({ head: viewingPage.head + 1, tail: viewingPage.tail + 1 });
      }
    }
  }, [activeIndex, isScrolling]);

  return (
    <FeedSwiper
      direction="vertical"
      slidesPerView="auto"
      centeredSlides={true}
      spaceBetween={4}
      initialSlide={10}
      speed={200}
      onSwiper={swiper => (swiperRef.current = swiper)}
      onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
      onTransitionStart={() => setIsScrolling(true)}
      onTransitionEnd={() => setIsScrolling(false)}
      style={{ height: '100vh' }}>
      {viewingEvents.map((event, idx) => (
        <SwiperSlide key={idx} style={{ height: 'auto' }}>
          <FeedCard event={event} />
        </SwiperSlide>
      ))}
    </FeedSwiper>
  );
};

export default FeedScroll;
