import FeedCard from './FeedCard';
import { SearchEventResponse } from 'Search';
import React, { useEffect, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';
import { useRoute } from '../../../hooks';

const FeedScrollWrapper = styled('div')({ position: 'relative' });

const FeedSwiper = styled(Swiper)({
  '.swiper-wrapper': {
    willChange: 'transform',
    '.swiper-slide': { willChange: 'transform' },
  },
});

const BlockScreen = styled('div')({
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  background: 'rgba(0, 0, 0, 0)',
  zIndex: 1000,
});

const FeedScroll = () => {
  const navigate = useRoute();

  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  // 데이터 호출 상태값
  const [dataTwoPoint, setDataTwoPoint] = useState({ head: 1, tail: 1 });
  const [eventDatas, setEventDatas] = useState<{ [key: string]: SearchEventResponse[] }>({});

  // 페이지 생성 상태값
  const [pages, setPages] = useState<{ [key: string]: SearchEventResponse[] }>({});
  const [pageTwoPoint, setPageTwoPoint] = useState({ head: -1, tail: 0 });

  // 열람 페이지 생성 상태값
  const [viewingPage, setViewingPage] = useState({ head: -1, tail: 0 });
  const [viewingEvents, setViewingEvents] = useState<SearchEventResponse[]>([]);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // 스크롤 상태값
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<string | null>(null); // 페이지 맨끝에서 새로 갱신시에만 사용

  // 랜덤 상태값
  const [randomSeed, setRandomSeed] = useState<number>(0);
  const [recentViewEventIds, setRecentViewEventIds] = useState<number[]>([]);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const viewingInfo = sessionStorage.getItem('feed-viewing-page');
  const oldViewEventIds = localStorage.getItem('old-view-events'); // 이미 갖고있던 값
  const newViewEventIds = localStorage.getItem('new-view-events'); // 직전에 열람한 값

  // 열람 event_ids 가공값
  const oldViewEventIdsArray = !!oldViewEventIds ? JSON.parse(oldViewEventIds) : [];
  const newViewEventIdsArray = !!newViewEventIds ? JSON.parse(newViewEventIds) : [];
  const totalViewEventIds = [...new Set([...oldViewEventIdsArray, ...newViewEventIdsArray])];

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
        randomSeed: randomSeed,
        eventIds: recentViewEventIds,
      })
      .then(response => {
        if (response && response.code === '000000') {
          const newEventDatas = response.result.hits.hits.map((el: any) => el._source);
          setEventDatas({ ...eventDatas, [`${startPoint}`]: newEventDatas });
          return response.result.hits;
        }
      });

  // <초기값 세팅[START]>
  // 뒤로가기로 온 경우 sessionStorage에서 값 불러오기
  // 새로 진입인 경우 새 randomSeed값 생성 및 저장
  // 뒤로가기로 온 경우 old 불러오기
  // 새로 진입인 경우 old+new 최대 50개 불러오기
  useEffect(() => {
    if (randomSeed === 0) {
      if (!!viewingInfo) {
        setRecentViewEventIds(oldViewEventIdsArray);

        const viewingInfoObj = JSON.parse(viewingInfo);
        setViewingPage(viewingInfoObj.viewingPage);
        setRandomSeed(viewingInfoObj.randomSeed);
      } else {
        const newRecentViewEventIds =
          totalViewEventIds.length > 50
            ? totalViewEventIds.slice(totalViewEventIds.length - 50)
            : totalViewEventIds;
        localStorage.setItem('old-view-events', JSON.stringify(newRecentViewEventIds));
        localStorage.removeItem('new-view-events');
        setRecentViewEventIds(newRecentViewEventIds);

        const getRandom = (min: number, max: number) =>
          Math.floor(Math.random() * (max - min) + min);
        setRandomSeed(getRandom(1, 1000));
      }
    }
  }, []);

  // 첫 데이터 호출 -> 총 이벤트 수 저장
  useEffect(() => {
    if (randomSeed > 0)
      updateEvents(1).then(res => {
        const newEventDatas = res.hits.map((el: any) => el._source);
        const newTotalEventCnt = res.total.value;
        setPages({ '0': newEventDatas });
        setTotalEventCnt(newTotalEventCnt);
      });
  }, [randomSeed]);
  // <초기값 세팅 [END]>

  // <페이지 생성>
  // 유저가 볼 페이지(10개, 10개 총 20개)가 세팅되지 않았다면 페이지 세팅이 완료될 때까지 반복
  // 데이터가 없다면 새로 호출
  // 있다면 이미 갖고있는 값 재활용
  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`];
    const secondPage = pages[`${viewingPage.tail}`];

    const makePageDatas = async (direction: string) => {
      const maxPageNum = Math.ceil(totalEventCnt / 10);
      const pointer = (point: number) =>
        point < 1 || point > maxPageNum ? Math.abs(maxPageNum - point) : point;

      const curPage =
        direction === 'up' ? pages[`${pageTwoPoint.head}`] : pages[`${pageTwoPoint.tail}`]; //현재 페이지가 얼마큼 차있는지 계산용
      const curDataPoint = direction === 'up' ? dataTwoPoint.head : dataTwoPoint.tail; //미사용. 다음값 계산용
      const nextDataPoint = curDataPoint + (direction === 'up' ? -1 : 1); //주 사용값
      const curPagePoint = direction === 'up' ? pageTwoPoint.head : pageTwoPoint.tail; //주 사용값
      const nextPagePoint = curPagePoint + (direction === 'up' ? -1 : 1); // 10개 이상으로 넘치는 값 미리 저장하기 위함

      if (curPage === undefined || curPage.length < 10) {
        let newPageDatas: SearchEventResponse[] = !!curPage ? [...curPage] : [];

        // 1. 총 데이터가 10개 미만인경우
        // 2. 이미 한번 불러온 페이지네이션인 경우
        if (totalEventCnt < 10) {
          const stack = [];
          while (stack.length < 10 && !!eventDatas['1'] && eventDatas['1'].length > 0) {
            stack.push(...eventDatas['1']);
          }
          if (direction === 'up') newPageDatas = [...stack, ...newPageDatas];
          else newPageDatas = [...newPageDatas, ...stack];
        } else {
          const existDatas = eventDatas[`${pointer(nextDataPoint)}`];
          if (!!existDatas) {
            if (direction === 'up') {
              newPageDatas = [...existDatas, ...newPageDatas];
              setDataTwoPoint({ ...dataTwoPoint, head: pointer(nextDataPoint) });
            } else {
              newPageDatas = [...newPageDatas, ...existDatas];
              setDataTwoPoint({ ...dataTwoPoint, tail: pointer(nextDataPoint) });
            }
          }
        }

        // 3. 1과 2로 인해 추가할 값이 있는 경우 먼저 처리
        // 4. 추가할 값이 없다 = 데이터를 새로 호출해와야함
        if (newPageDatas.length > (!!curPage ? curPage.length : 0)) {
          if (direction === 'up') {
            if (newPageDatas.length > 10) {
              setPages({
                ...pages,
                [`${nextPagePoint}`]: newPageDatas.slice(0, newPageDatas.length - 10),
                [`${curPagePoint}`]: newPageDatas.slice(newPageDatas.length - 10),
              });
              setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
            } else {
              setPages({
                ...pages,
                [`${curPagePoint}`]: newPageDatas,
              });
              if (newPageDatas.length === 10)
                setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
            }
          } else {
            setPages({
              ...pages,
              [`${curPagePoint}`]: newPageDatas.slice(0, 10),
              [`${nextPagePoint}`]: newPageDatas.slice(10),
            });
            if (newPageDatas.length >= 10)
              setPageTwoPoint({ ...pageTwoPoint, tail: pageTwoPoint.tail + 1 });
          }
        } else {
          await updateEvents(pointer(nextDataPoint)).then(res => {
            let addedDatas = [];
            if (direction === 'up') {
              addedDatas = [...res.hits.map((el: any) => el._source), ...newPageDatas];
              setDataTwoPoint({ ...dataTwoPoint, head: pointer(nextDataPoint) });
              if (addedDatas.length > 10) {
                setPages({
                  ...pages,
                  [`${nextPagePoint}`]: addedDatas.slice(0, addedDatas.length - 10),
                  [`${curPagePoint}`]: addedDatas.slice(addedDatas.length - 10),
                });
                setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
              } else {
                setPages({
                  ...pages,
                  [`${curPagePoint}`]: addedDatas,
                });
                if (newPageDatas.length === 10)
                  setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
              }
            } else {
              addedDatas = [...newPageDatas, ...res.hits.map((el: any) => el._source)];
              setDataTwoPoint({ ...dataTwoPoint, tail: pointer(nextDataPoint) });
              setPages({
                ...pages,
                [`${curPagePoint}`]: addedDatas.slice(0, 10),
                [`${nextPagePoint}`]: addedDatas.slice(10),
              });
              if (newPageDatas.length >= 10)
                setPageTwoPoint({ ...pageTwoPoint, tail: pageTwoPoint.tail + 1 });
            }
          });
        }
      } else {
        direction === 'up'
          ? setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 })
          : setPageTwoPoint({ ...pageTwoPoint, tail: pageTwoPoint.tail + 1 });
      }
    };

    if (totalEventCnt > 0 && randomSeed > 0) {
      if (
        (firstPage === undefined || firstPage.length < 10) &&
        pageTwoPoint.head >= viewingPage.head
      )
        makePageDatas('up');
      if (
        (secondPage === undefined || secondPage.length < 10) &&
        pageTwoPoint.tail <= viewingPage.tail
      )
        makePageDatas('down');
    }
  }, [totalEventCnt, viewingPage, pages, randomSeed, pageTwoPoint]);

  // 페이지를 채울 데이터 20개가 완성되었다면 화면에 페이지를 노출시키고 activeIndex로 이동
  // sessionStorage 값이 존재(뒤로가기)한다면 해당 위치로 이동
  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`];
    const secondPage = pages[`${viewingPage.tail}`];

    if (firstPage?.length >= 10 && secondPage?.length >= 10) {
      if (!!viewingInfo) {
        const viewingInfoObj = JSON.parse(viewingInfo);
        setViewingEvents([...firstPage, ...secondPage]);
        swiperRef.current.slideTo(viewingInfoObj.activeIndex, 0);
        sessionStorage.removeItem('feed-viewing-page');
      } else {
        if (activeIndex <= 1 || activeIndex >= 18) {
          if (scrollDirection === 'up') {
            setViewingEvents([...secondPage, ...secondPage]);
            swiperRef.current.slideTo(activeIndex + 10, 0);
          } else {
            setViewingEvents([...firstPage, ...firstPage]);
            swiperRef.current.slideTo(activeIndex - 10, 0);
          }
        }
        setViewingEvents([...firstPage, ...secondPage]);
        if (!!scrollDirection) setScrollDirection(null);
      }
    }
  }, [pages, viewingPage]);

  // <스크롤 제어>
  // 페이지의 맨 끝으로 이동했다면 다시 페이지 갱신
  // viewingPage(보는 페이지) 이동 -> 해당 페이지가 모두 채워져있는지 체크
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
    // 보던 피드 목록 저장
    const viewingInfo = {
      randomSeed: randomSeed,
      viewingPage: viewingPage,
      activeIndex: activeIndex,
    };
    sessionStorage.setItem('feed-viewing-page', JSON.stringify(viewingInfo));

    // 열람한 피드 기록 -> 이벤트 상세페이지에서 처리 필요
    localStorage.setItem('new-view-events', JSON.stringify([...newViewEventIdsArray, eventId]));

    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
  };

  return (
    <FeedScrollWrapper>
      {isScrolling && <BlockScreen />}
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
    </FeedScrollWrapper>
  );
};

export default FeedScroll;
