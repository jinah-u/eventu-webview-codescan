import FeedCard from './FeedCard';
import { SearchEventResponse } from 'Search';
import React, { useEffect, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import HiddenCard from './HiddenCard';
import { Advertise, CardData, HiddenCardItem, RandomColor } from '../../../types/feed';
import { useViewFeedQuery } from '../../../queries/useFeedQuery';

const MockHiddenCard: Advertise[] = [
  { id: 1, url: 'https://www.naver.com' },
  { id: 2, url: 'https://www.naver.com' },
  { id: 3, url: 'https://www.naver.com' },
  { id: 4, url: 'https://www.naver.com' },
  { id: 5, url: 'https://www.naver.com' },
];

const colorPalette: RandomColor[] = ['blue', 'mint', 'pink'];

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
  const navigate = useCustomNavigate();

  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  // 데이터 호출 상태값
  const [eventTwoPoint, setEventTwoPoint] = useState({ head: 1, tail: 1 }); // 현재 불러온 위치
  const [cardDatas, setCardDatas] = useState<{ [key: string]: CardData[] }>({});
  const [hiddenCardDatas, setHiddenCardDatas] = useState<{ [key: string]: HiddenCardItem }>({});
  const [hiddenCardUsePoint, setHiddenCardUsePoint] = useState<number>(0); // 앞으로 사용할 위치

  // 히든카드 - 광고 상태값
  const [adCallPoint, setAdCallPoint] = useState<number>(0); // 앞으로 불러올 위치
  const [adUsePoint, setAdUsePoint] = useState<number>(0); // 앞으로 불러올 위치
  const [adDatas, setAdDatas] = useState<Advertise[]>([]);
  const [totalAdCnt, setTotalAdCnt] = useState<number | null>(null);

  // 페이지 생성 상태값
  const [pages, setPages] = useState<{ [key: string]: CardData[] }>({});
  const [pageTwoPoint, setPageTwoPoint] = useState({ head: -1, tail: 0 }); // 현재 불러온 위치

  // 열람 페이지 생성 상태값
  const [viewingPage, setViewingPage] = useState({ head: -1, tail: 0 }); // 현재 불러온 위치
  const [viewingCards, setViewingCards] = useState<CardData[]>([]);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState(12);

  // 스크롤 상태값
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<string | null>(null); // 페이지 맨끝에서 새로 갱신시에만 사용

  // 랜덤 상태값
  const [randomSeed, setRandomSeed] = useState<number>(0);
  const [recentViewEventIds, setRecentViewEventIds] = useState<number[]>([]);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const oldViewEventIds = localStorage.getItem('old-view-events'); // 이미 갖고있던 값
  const newViewEventIds = localStorage.getItem('new-view-events'); // 직전에 열람한 값

  // 열람 event_ids 가공값
  const oldViewEventIdsArray = !!oldViewEventIds ? JSON.parse(oldViewEventIds) : [];
  const newViewEventIdsArray = !!newViewEventIds ? JSON.parse(newViewEventIds) : [];
  const totalViewEventIds = [...new Set([...oldViewEventIdsArray, ...newViewEventIdsArray])];

  const onlyShowingCards = (cardDatas: CardData[] = []) =>
    cardDatas.filter(
      el => el.dataType === 0 || (el.dataType === 1 && hiddenCardDatas[`${el.dataInfo}`].isShow),
    );
  const onlyShowingCardsLength = (cardDatas: CardData[] = []) => onlyShowingCards(cardDatas).length;

  const makeEventCardDatas = (eventDatas: SearchEventResponse[]) =>
    eventDatas?.map(el => {
      return { dataType: 0, dataInfo: el };
    });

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
          let newCardDatas = [];
          if (totalAdCnt !== null && totalAdCnt > 0) {
            if (newEventDatas.length < 4)
              newCardDatas = [...makeEventCardDatas(newEventDatas).slice(0, 4)];
            else if (newEventDatas.length < 10) {
              newCardDatas = [
                ...makeEventCardDatas(newEventDatas).slice(0, 4),
                { dataType: 1, dataInfo: hiddenCardUsePoint },
                ...makeEventCardDatas(newEventDatas).slice(4),
              ];
              setHiddenCardUsePoint(hiddenCardUsePoint + 1);
            } else {
              newCardDatas = [
                ...makeEventCardDatas(newEventDatas).slice(0, 4),
                { dataType: 1, dataInfo: hiddenCardUsePoint },
                ...makeEventCardDatas(newEventDatas).slice(4),
                { dataType: 1, dataInfo: hiddenCardUsePoint + 1 },
              ];
              setHiddenCardUsePoint(hiddenCardUsePoint + 2);
            }
          } else newCardDatas = makeEventCardDatas(newEventDatas);
          setCardDatas({ ...cardDatas, [`${startPoint}`]: newCardDatas });
          return {
            totalVal: response.result.hits.total.value,
            data: newCardDatas,
          };
        }
      });

  // view feed tab mutation
  const { mutateAsync: viewFeedMutate } = useViewFeedQuery();

  // <초기값 세팅[START]>
  // 새로 진입인 경우 새 randomSeed값 생성 및 저장
  // 새로 진입인 경우 old+new 최대 50개 불러오기
  useEffect(() => {
    if (randomSeed === 0) {
      const newRecentViewEventIds =
        totalViewEventIds.length > 50
          ? totalViewEventIds.slice(totalViewEventIds.length - 50)
          : totalViewEventIds;
      localStorage.setItem('old-view-events', JSON.stringify(newRecentViewEventIds));
      localStorage.removeItem('new-view-events');
      setRecentViewEventIds(newRecentViewEventIds);

      const getRandom = (min: number, max: number) => Math.floor(Math.random() * (max - min) + min);
      setRandomSeed(getRandom(1, 1000));
      viewFeedMutate().then(() => {
        console.log('view feed requested.');
      });
    }
  }, []);

  // 첫 데이터 호출 -> 총 이벤트 수 저장
  useEffect(() => {
    if (randomSeed > 0 && totalAdCnt !== null)
      updateEvents(1).then(res => {
        if (!!res) {
          setPages({ '0': res.data });
          setTotalEventCnt(res.totalVal);
        }
      });
  }, [randomSeed, totalAdCnt]);

  // 히든카드용
  // 광고 최대 20개 채워넣기
  useEffect(() => {
    setAdDatas(MockHiddenCard);
    const newHiddenCardDatas: any = {};
    for (let i = 0; i < 10; i++) {
      const randomNum = Math.floor(Math.random() * 3);
      newHiddenCardDatas[`${i}`] = {
        id: MockHiddenCard[i % MockHiddenCard.length].id,
        url: MockHiddenCard[i % MockHiddenCard.length].url,
        color: colorPalette[randomNum],
        isGavePoint: false,
        isShow: true,
      };
    }
    setHiddenCardDatas(newHiddenCardDatas);
    setAdCallPoint(MockHiddenCard.length);
    setAdUsePoint(10 % MockHiddenCard.length);
    setTotalAdCnt(MockHiddenCard.length);
  }, []);
  // <초기값 세팅 [END]>

  // (추가하기) 광고 끝까지 썼는데(adCallPoint - adUsePoint <= 1) totalAdCnt > 현재 불러온 광고 개수(adOrder.length)라면 추가 호출
  useEffect(() => {
    if (!!totalAdCnt && hiddenCardUsePoint > 0 && hiddenCardUsePoint % 10 === 0) {
      if (totalAdCnt > adCallPoint) {
        // 10개 추가 호출
      } else {
        const newHiddenCardDatas: any = { ...hiddenCardDatas };
        for (let i = 0; i < 10; i++) {
          const randomNum = Math.floor(Math.random() * 3);
          newHiddenCardDatas[`${i + hiddenCardUsePoint}`] = {
            id: adDatas[(adUsePoint + i) % totalAdCnt].id,
            url: adDatas[(adUsePoint + i) % totalAdCnt].url,
            color: colorPalette[randomNum],
            isGavePoint: false,
            isShow: true,
          };
        }
        setHiddenCardDatas(newHiddenCardDatas);
        setAdUsePoint((adUsePoint + 10) % totalAdCnt);
      }
    }
  }, [hiddenCardUsePoint]);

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
      const curEventPoint = direction === 'up' ? eventTwoPoint.head : eventTwoPoint.tail; //미사용. 다음값 계산용
      const nextEventPoint = curEventPoint + (direction === 'up' ? -1 : 1); //주 사용값
      const curPagePoint = direction === 'up' ? pageTwoPoint.head : pageTwoPoint.tail; //주 사용값
      const nextPagePoint = curPagePoint + (direction === 'up' ? -1 : 1); // 10개 이상으로 넘치는 값 미리 저장하기 위함

      if (curPage === undefined || curPage.length < 12) {
        let newPageDatas: CardData[] = !!curPage ? [...curPage] : [];

        // 1. 총 데이터가 10개 미만인경우
        // 2. 이미 한번 불러온 페이지네이션인 경우
        if (totalEventCnt < 12) {
          const stack: CardData[] = [];
          while (stack.length < 12 && !!cardDatas['1'] && cardDatas['1'].length > 0) {
            stack.push(...cardDatas['1']);
          }
          if (direction === 'up') newPageDatas = [...stack, ...newPageDatas];
          else newPageDatas = [...newPageDatas, ...stack];
        } else {
          const existDatas = cardDatas[`${pointer(nextEventPoint)}`];
          if (!!existDatas) {
            if (direction === 'up') {
              newPageDatas = [...existDatas, ...newPageDatas];
              setEventTwoPoint({ ...eventTwoPoint, head: pointer(nextEventPoint) });
            } else {
              newPageDatas = [...newPageDatas, ...existDatas];
              setEventTwoPoint({ ...eventTwoPoint, tail: pointer(nextEventPoint) });
            }
          }
        }

        // 3. 1과 2로 인해 추가할 값이 있는 경우 먼저 처리
        // 4. 추가할 값이 없다 = 데이터를 새로 호출해와야함
        if (newPageDatas.length > (!!curPage ? curPage.length : 0)) {
          if (direction === 'up') {
            if (newPageDatas.length > 12) {
              setPages({
                ...pages,
                [`${nextPagePoint}`]: newPageDatas.slice(0, newPageDatas.length - 12),
                [`${curPagePoint}`]: newPageDatas.slice(newPageDatas.length - 12),
              });
              setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
            } else {
              setPages({
                ...pages,
                [`${curPagePoint}`]: newPageDatas,
              });
              if (newPageDatas.length === 12)
                setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
            }
          } else {
            setPages({
              ...pages,
              [`${curPagePoint}`]: newPageDatas.slice(0, 12),
              [`${nextPagePoint}`]: newPageDatas.slice(12),
            });
            if (newPageDatas.length >= 12)
              setPageTwoPoint({ ...pageTwoPoint, tail: pageTwoPoint.tail + 1 });
          }
        } else {
          await updateEvents(pointer(nextEventPoint)).then(res => {
            if (!!res) {
              let addedDatas = [];
              if (direction === 'up') {
                addedDatas = [...res.data, ...newPageDatas];
                setEventTwoPoint({ ...eventTwoPoint, head: pointer(nextEventPoint) });
                if (addedDatas.length > 12) {
                  setPages({
                    ...pages,
                    [`${nextPagePoint}`]: addedDatas.slice(0, addedDatas.length - 12),
                    [`${curPagePoint}`]: addedDatas.slice(addedDatas.length - 12),
                  });
                  setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
                } else {
                  setPages({
                    ...pages,
                    [`${curPagePoint}`]: addedDatas,
                  });
                  if (newPageDatas.length === 12)
                    setPageTwoPoint({ ...pageTwoPoint, head: pageTwoPoint.head - 1 });
                }
              } else {
                addedDatas = [...newPageDatas, ...res.data];
                setEventTwoPoint({ ...eventTwoPoint, tail: pointer(nextEventPoint) });
                setPages({
                  ...pages,
                  [`${curPagePoint}`]: addedDatas.slice(0, 12),
                  [`${nextPagePoint}`]: addedDatas.slice(12),
                });
                if (newPageDatas.length >= 12)
                  setPageTwoPoint({ ...pageTwoPoint, tail: pageTwoPoint.tail + 1 });
              }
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
        (firstPage === undefined || firstPage.length < 12) &&
        pageTwoPoint.head >= viewingPage.head
      )
        makePageDatas('up');
      if (
        (secondPage === undefined || secondPage.length < 12) &&
        pageTwoPoint.tail <= viewingPage.tail
      )
        makePageDatas('down');
    }
  }, [totalEventCnt, viewingPage, pages, randomSeed, pageTwoPoint]);

  // 페이지를 채울 데이터 24개가 완성되었다면 화면에 페이지를 노출시키고 activeIndex로 이동
  // sessionStorage 값이 존재(뒤로가기)한다면 해당 위치로 이동
  useEffect(() => {
    const firstPage = pages[`${viewingPage.head}`] || [];
    const secondPage = pages[`${viewingPage.tail}`] || [];
    const prevPage = pages[`${viewingPage.head - 1}`] || [];

    if (firstPage?.length === 12 && secondPage?.length === 12) {
      if (activeIndex <= 1 || activeIndex >= onlyShowingCardsLength(viewingCards) - 2) {
        if (scrollDirection === 'up') {
          setViewingCards([...secondPage, ...secondPage]);
          swiperRef.current?.slideTo(activeIndex + onlyShowingCardsLength(firstPage) || 0, 0);
        } else {
          setViewingCards([...firstPage, ...firstPage]);
          swiperRef.current?.slideTo(activeIndex - (onlyShowingCardsLength(prevPage) || 0), 0);
        }
      }
      setViewingCards([...firstPage, ...secondPage]);
      if (!!scrollDirection) setScrollDirection(null);
    }
  }, [pages, viewingPage]);

  // <스크롤 제어>
  // 페이지의 맨 끝으로 이동했다면 다시 페이지 갱신
  // viewingPage(보는 페이지) 이동 -> 해당 페이지가 모두 채워져있는지 체크
  useEffect(() => {
    if (!isScrolling && viewingCards.length === 24) {
      if (activeIndex <= 1) {
        setScrollDirection('up');
        setViewingPage({ head: viewingPage.head - 1, tail: viewingPage.tail - 1 });
      }
      if (activeIndex >= onlyShowingCardsLength(viewingCards) - 2) {
        setScrollDirection('down');
        setViewingPage({ head: viewingPage.head + 1, tail: viewingPage.tail + 1 });
      }
    }
  }, [activeIndex, isScrolling, viewingCards]);

  const goEventDetailPage = (eventId: number) => {
    // 열람한 피드 기록 -> 이벤트 상세페이지에서 처리 필요
    localStorage.setItem('new-view-events', JSON.stringify([...newViewEventIdsArray, eventId]));

    navigate(`/event/${eventId}`);
  };

  return (
    viewingCards.length === 24 && (
      <FeedScrollWrapper>
        {isScrolling && <BlockScreen />}
        <FeedSwiper
          direction="vertical"
          slidesPerView="auto"
          centeredSlides={true}
          spaceBetween={4}
          initialSlide={12}
          speed={200}
          onSwiper={swiper => (swiperRef.current = swiper)}
          onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
          onTransitionStart={() => setIsScrolling(true)}
          onTransitionEnd={() => setIsScrolling(false)}
          style={{ height: '100vh' }}>
          {onlyShowingCards(viewingCards).map(
            (cardData, idx) =>
              !!cardData && (
                <SwiperSlide key={idx} style={{ height: 'auto' }}>
                  {cardData.dataType === 0
                    ? () => {
                        const event = cardData.dataInfo as SearchEventResponse;
                        return (
                          <FeedCard
                            event={event}
                            onClick={() => goEventDetailPage(event.event_id)}
                          />
                        );
                      }
                    : () => {
                        const hiddenCard = hiddenCardDatas[`${cardData.dataInfo}`];
                        return (
                          <HiddenCard
                            hiddenCard={hiddenCard}
                            hiddenCardDatas={hiddenCardDatas}
                            setHiddenCardDatas={setHiddenCardDatas}
                            viewingCards={viewingCards}
                            activeIndex={activeIndex}
                            swiperRef={swiperRef}
                          />
                        );
                      }}
                </SwiperSlide>
              ),
          )}
        </FeedSwiper>
      </FeedScrollWrapper>
    )
  );
};

export default FeedScroll;
