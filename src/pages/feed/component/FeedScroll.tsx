import FeedCard from './FeedCard';
import { SearchEventResponse } from 'Search';
import React, { useEffect, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';
import { feedQuery } from '../../../utils/elasticsearchQuerys';
import { useRoute } from '../../../hooks';

const FeedSwiper = styled(Swiper)({
  '.swiper-wrapper': {
    willChange: 'transform',
    '.swiper-slide': { willChange: 'transform' },
  },
});

const FeedScroll = () => {
  const navigate = useRoute();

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

  const [randomSeed, setRandomSeed] = useState<number>(0);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const updateEvents = (startPoint: number) =>
    searchQuery
      .mutateAsync({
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
        size: 10,
        start: (startPoint - 1) * 10,
        // randomSeed: randomSeed,
        randomSeed: 620,
      })
      .then(response => {
        if (response && response.code === '000000') {
          const newEventDatas = response.result.hits.hits.map((el: any) => el._source);
          setEventDatas({ ...eventDatas, [`${startPoint}`]: newEventDatas });
          return response.result.hits;
        }
      });
  // const viewingInfo = sessionStorage.getItem('feed-viewing-page');
  //초기값 세팅 [START]
  useEffect(() => {
    if (randomSeed === 0) {
      // if (!!viewingInfo) {
      //   const viewingInfoObj = JSON.parse(viewingInfo);
      //   setViewingPage(viewingInfoObj.viewingPage);
      //   setRandomSeed(viewingInfoObj.randomSeed);
      // } else {
      const getRandom = (min: number, max: number) => Math.floor(Math.random() * (max - min) + min);
      setRandomSeed(getRandom(1, 1000));
      // }
    }
  }, []);

  useEffect(() => {
    if (randomSeed > 0)
      updateEvents(1).then(res => {
        const newEventDatas = res.hits.map((el: any) => el._source);
        const newTotalEventCnt = res.total.value;
        setPages({ '0': newEventDatas });
        setTotalEventCnt(newTotalEventCnt);
      });
  }, [randomSeed]);
  //초기값 세팅 [END]

  //페이지 생성
  useEffect(() => {
    const makePageDatas = (direction: string) => {
      const firstPage = pages[`${viewingPage.head}`];
      const secondPage = pages[`${viewingPage.tail}`];

      const maxPageNum = Math.ceil(totalEventCnt / 10);
      const pointer = (point: number) =>
        point < 1 || point > maxPageNum ? Math.abs(maxPageNum - point) : point;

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
            if (newPageDatas.length > 10) {
              setPages({
                ...pages,
                [`${nextViewingPage}`]: newPageDatas.slice(0, newPageDatas.length - 10),
                [`${curViewingPage}`]: newPageDatas.slice(newPageDatas.length - 10),
              });
            } else {
              setPages({
                ...pages,
                [`${curViewingPage}`]: newPageDatas,
              });
            }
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
              if (addedDatas.length > 10) {
                setPages({
                  ...pages,
                  [`${nextViewingPage}`]: addedDatas.slice(0, addedDatas.length - 10),
                  [`${curViewingPage}`]: addedDatas.slice(addedDatas.length - 10),
                });
              } else {
                setPages({
                  ...pages,
                  [`${curViewingPage}`]: addedDatas,
                });
              }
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

    if (totalEventCnt > 0 && randomSeed > 0) {
      makePageDatas('up');
      makePageDatas('down');
    }
  }, [totalEventCnt, viewingPage, pages, randomSeed]);

  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`];
    const secondPage = pages[`${viewingPage.tail}`];

    if (firstPage?.length >= 10 && secondPage?.length >= 10) {
      // if (!!viewingInfo) {
      //   const viewingInfoObj = JSON.parse(viewingInfo);
      //   setViewingEvents([...firstPage, ...secondPage]);
      //   swiperRef.current.slideTo(viewingInfoObj.activeIndex, 0);
      //   sessionStorage.removeItem('feed-viewing-page');
      // } else {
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
      // }
    }
  }, [pages, viewingPage]);
  console.log(pages);
  // 스크롤 제어
  useEffect(() => {
    if (!isScrolling && totalEventCnt > 0 && randomSeed > 0) {
      if (activeIndex <= 1) {
        setScrollDirection('up');
        setViewingPage({ head: viewingPage.head - 1, tail: viewingPage.tail - 1 });
      }
      if (activeIndex >= 18) {
        setScrollDirection('down');
        setViewingPage({ head: viewingPage.head + 1, tail: viewingPage.tail + 1 });
      }
    }
  }, [activeIndex, isScrolling, totalEventCnt, randomSeed]);

  const goEventDetailPage = (eventId: number) => {
    const viewingInfo = {
      randomSeed: randomSeed,
      viewingPage: viewingPage,
      activeIndex: activeIndex,
    };
    sessionStorage.setItem('feed-viewing-page', JSON.stringify(viewingInfo));

    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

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
      {viewingEvents.map(
        (event, idx) =>
          !!event && (
            <SwiperSlide key={idx} style={{ height: 'auto' }}>
              <FeedCard event={event} onClick={() => goEventDetailPage(event.event_id)} />
            </SwiperSlide>
          ),
      )}
    </FeedSwiper>
  );
};

export default FeedScroll;
