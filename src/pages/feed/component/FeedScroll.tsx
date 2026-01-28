import FeedCard from './FeedCard';
import { useEffect, useMemo, useRef, useState } from 'react';
import useSearchQuery from '../../../queries/useSearchQuery';
import { Swiper, SwiperSlide } from 'swiper/react';
import { styled } from '@mui/material';
import HiddenCard from './HiddenCard';
import { Event, Feed, Search } from 'types';
import { useViewFeedQuery } from '../../../queries/useFeedQuery';
import { Virtual } from 'swiper/modules';
import useEventQuery from '../../../queries/useEventQuery';
import useTouchDrag from '../../../hooks/useTouchDrag.hook';
import useVisibilityChange from '../../../hooks/useVisibilityChange.hook';
import { USE_MOCK_DATA } from 'constants/mock';

const colorPalette: Feed.RandomColor[] = ['blue', 'pink', 'purple'];

const ShoreScrollWrapper = styled('div')(({ isOne }: { isOne: boolean }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '100px 0',
  height: isOne ? '100vh' : 'none',
}));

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

type FeedInterestData = {
  [key: string]: Feed.InterestData;
};

type FeedCardDataMap = { [key: string]: Feed.CardData };

type FeedShowingCardList = number[] | null;

type FeedHiddenCardMap = { [key: string]: Feed.HiddenCardItem };

// --------------------------------------------------------------------------
// [개발용 Mock Data 설정]
// 로컬 환경에서 인증/API 없이 피드 동작 및 애니메이션을 검증하기 위한 설정입니다.
//
// 사용법:
// 1. constants/mock.ts 파일의 USE_MOCK_DATA 값을 true로 변경하세요.
//
// 기능:
// - true 설정 시 서버 API(viewFeedMutate)를 호출하지 않고 로컬 더미 데이터를 생성합니다.
// - 총 20개의 더미 이벤트와 히든카드가 자동으로 리스트에 추가됩니다.
// --------------------------------------------------------------------------

const FeedScroll = () => {
  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  // 데이터 호출 상태값
  const [totalEventCnt, setTotalEventCnt] = useState<number | null>(null);
  const [showingCards, setShowingCards] = useState<FeedShowingCardList>([]);
  const [cardDatas, setCardDatas] = useState<FeedCardDataMap>({});
  const [hiddenCardDatas, setHiddenCardDatas] = useState<FeedHiddenCardMap>({});
  const [interestDatas, setInterestDatas] = useState<FeedInterestData>({});

  // 스크롤 상태값
  const [isIndexChanging, setIsIndexChanging] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);

  // 데이터 호출 상태값
  const [timestamp] = useState<number>(Date.now());

  // 랜덤 상태값
  const [randomSeed, setRandomSeed] = useState<number>(0);
  const [recentViewEventIds, setRecentViewEventIds] = useState<number[]>([]);

  // 열람 event_ids
  const oldViewEventIds = localStorage.getItem('old-view-events'); // 이미 갖고있던 값
  const newViewEventIds = localStorage.getItem('new-view-events'); // 직전에 열람한 값

  // 열람 event_ids 가공값
  const oldViewEventIdsArray = !!oldViewEventIds ? JSON.parse(oldViewEventIds) : [];
  const newViewEventIdsArray = !!newViewEventIds ? JSON.parse(newViewEventIds) : [];
  const totalViewEventIds = [...new Set([...oldViewEventIdsArray, ...newViewEventIdsArray])];

  // 히든카드 상태값
  const { mutateAsync: viewFeedMutate } = useViewFeedQuery();
  const { mutateAsync: getInterestsMutate } = useEventQuery.useGetEventInterestListQuery();
  const { mutateAsync: getInterestsCountMutate } =
    useEventQuery.useGetEventInterestCountListQuery();

  const searchQuery = useSearchQuery.useGetSearchResultQuery();
  const { isDragging } = useTouchDrag();
  const { visibleCount } = useVisibilityChange({});

  const isScrolling = isDragging || isIndexChanging;

  const slidesPerView = useMemo(() => {
    return window.innerHeight / (window.innerWidth - 16 + 100);
  }, [window.innerWidth, window.innerHeight]);

  // 히든카드 삽입 패턴 상수
  const FEED_PATTERN_CYCLE = 9;
  const FEED_PATTERN_OFFSET_1 = 4;
  const FEED_PATTERN_OFFSET_2 = 0;
  const FIRST_HIDDEN_CARD_OFFSET = 1;

  const shouldInsertHidden = (index: number) => {
    return (
      index !== totalEventCnt &&
      (index % FEED_PATTERN_CYCLE === FEED_PATTERN_OFFSET_2 ||
        index % FEED_PATTERN_CYCLE === FEED_PATTERN_OFFSET_1)
    );
  };

  // 필수 초기값 세팅
  useEffect(() => {
    if (USE_MOCK_DATA) {
      // Mock Data 생성
      const mockTotalCount = 20;
      setTotalEventCnt(mockTotalCount);

      const mockCardDatas: FeedCardDataMap = {};

      let cardKeyIdx = 1;
      let hiddenCardKeyIdx = 1;

      // 첫번째 히든 카드 고정
      mockCardDatas[cardKeyIdx] = { dataType: 1, dataInfo: hiddenCardKeyIdx };
      const mockHiddenCardDatas: { [key: string]: Feed.HiddenCardItem } = {
        [hiddenCardKeyIdx]: {
          id: hiddenCardKeyIdx,
          color: colorPalette[Math.floor(Math.random() * 3)],
          isGavePoint: false,
          isShow: true,
        },
      };

      cardKeyIdx++;
      hiddenCardKeyIdx++;

      for (let i = 1; i <= mockTotalCount; i++) {
        mockCardDatas[`${cardKeyIdx}`] = {
          dataType: 0,
          dataInfo: {
            event_id: i,
            event_nm: `Mock Event ${i}`,
            thumbnail_img_url: 'https://picsum.photos/300',
            keyword_nms: '[키워드1],[키워드2]',
            // 필요한 다른 필드들 더미 값 채우기...
          } as Search.SearchEventResponse,
        };

        if (shouldInsertHidden(i)) {
          mockCardDatas[`${cardKeyIdx + 1}`] = { dataType: 1, dataInfo: hiddenCardKeyIdx };
          mockHiddenCardDatas[`${hiddenCardKeyIdx}`] = {
            id: hiddenCardKeyIdx,
            color: colorPalette[Math.floor(Math.random() * 3)],
            isGavePoint: false,
            isShow: true,
          };
          cardKeyIdx = cardKeyIdx + 2;
          hiddenCardKeyIdx = hiddenCardKeyIdx + 1;
        } else {
          cardKeyIdx = cardKeyIdx + 1;
        }
      }

      setCardDatas(mockCardDatas);
      setHiddenCardDatas(mockHiddenCardDatas);
      setShowingCards(Object.keys(mockCardDatas).map(Number));
    } else if (randomSeed === 0) {
      const newRecentViewEventIds =
        totalViewEventIds.length > 50
          ? totalViewEventIds.slice(totalViewEventIds.length - 50)
          : totalViewEventIds;
      localStorage.setItem('old-view-events', JSON.stringify(newRecentViewEventIds));
      localStorage.removeItem('new-view-events');
      setRecentViewEventIds(newRecentViewEventIds);

      const getRandom = (min: number, max: number) => Math.floor(Math.random() * (max - min) + min);
      setRandomSeed(getRandom(1, 1000));
      viewFeedMutate();
    }
  }, []);

  // 총 이벤트 수 가져오기
  useEffect(() => {
    if (randomSeed > 0 && totalEventCnt === null)
      updateEvents(1).then(res => {
        if (!!res) {
          setTotalEventCnt(Math.min(res.totalVal, 9999));
        }
      });
  }, [randomSeed, totalEventCnt]);
  useEffect(() => {
    if (totalEventCnt !== null) {
      const newCardDatas: { [key: string]: Feed.CardData } = { ...cardDatas };

      let cardKeyIdx = 1;
      let hiddenCardKeyIdx = 1;

      // 첫번째 히든 카드 고정
      newCardDatas[cardKeyIdx] = { dataType: 1, dataInfo: hiddenCardKeyIdx };
      const newHiddenCardDatas: FeedHiddenCardMap = {
        [hiddenCardKeyIdx]: {
          id: hiddenCardKeyIdx,
          color: colorPalette[Math.floor(Math.random() * 3)],
          isGavePoint: false,
          isShow: true,
        },
      };

      cardKeyIdx++;
      hiddenCardKeyIdx++;

      for (let i = 1; i <= totalEventCnt; i++) {
        newCardDatas[`${cardKeyIdx}`] = {
          dataType: 0,
          dataInfo: newCardDatas[`${cardKeyIdx}`]?.dataInfo || null,
        };

        if (shouldInsertHidden(i)) {
          newCardDatas[`${cardKeyIdx + 1}`] = { dataType: 1, dataInfo: hiddenCardKeyIdx };
          newHiddenCardDatas[`${hiddenCardKeyIdx}`] = {
            id: hiddenCardKeyIdx,
            color: colorPalette[Math.floor(Math.random() * 3)],
            isGavePoint: false,
            isShow: true,
          };
          cardKeyIdx = cardKeyIdx + 2;
          hiddenCardKeyIdx = hiddenCardKeyIdx + 1;
        } else {
          cardKeyIdx = cardKeyIdx + 1;
        }
      }

      setCardDatas(newCardDatas);
      setHiddenCardDatas(newHiddenCardDatas);
    }
  }, [totalEventCnt]);

  // 보여줄 카드 목록 생성
  useEffect(() => {
    const newShowingCards = [];
    for (let key of Object.keys(cardDatas)) {
      const cardData = cardDatas[`${key}`];
      if (cardData.dataType === 0 || hiddenCardDatas[`${cardData.dataInfo}`].isShow)
        newShowingCards.push(Number(key));
    }
    setShowingCards(newShowingCards);
  }, [hiddenCardDatas]);

  // 빠진 데이터 업데이트
  useEffect(() => {
    if (showingCards !== null && totalEventCnt !== null) {
      if (
        cardDatas[`${showingCards[showingCards.length - 1]}`]?.dataInfo === null ||
        cardDatas[`${showingCards[showingCards.length - 2]}`]?.dataInfo === null
      )
        updateEvents(Math.ceil(totalEventCnt / 9));
      else if (activeIndex > 4 && cardDatas[`${showingCards[activeIndex - 4]}`]?.dataInfo === null)
        updateEvents(Math.ceil(showingCards[activeIndex - 4] / 11));
      else if (
        activeIndex + 4 < showingCards.length &&
        cardDatas[`${showingCards[activeIndex + 4]}`]?.dataInfo === null
      ) {
        updateEvents(Math.ceil(showingCards[activeIndex + 4] / 11));
      }
    }
  }, [activeIndex, showingCards, totalEventCnt]);

  const updateEvents = (page: number) =>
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
        size: 9,
        start: (page - 1) * 9,
        randomSeed: randomSeed,
        timestamp: timestamp,
        eventIds: recentViewEventIds,
      })
      .then(async response => {
        if (response && response.code === '000000') {
          const newEventDatas: Search.SearchEventResponse[] = response.result.hits.hits.map(
            (el: any) => el._source,
          );
          const newCardDatas = { ...cardDatas };
          for (let i = 0; i < newEventDatas.length; i++) {
            const baseIndex = i < 4 ? (page - 1) * 11 + i + 1 : (page - 1) * 11 + i + 2;

            const cardIndex = baseIndex + FIRST_HIDDEN_CARD_OFFSET;

            newCardDatas[`${cardIndex}`] = {
              dataType: 0,
              dataInfo: newEventDatas[i],
            };
          }

          const newEventIds = newEventDatas.map(el => el.event_id);
          if (newEventIds.some(id => !interestDatas[`${id}`])) await updateInterest(newEventIds);

          setCardDatas(newCardDatas);

          return {
            totalVal: response.result.hits.total.value,
          };
        }
      });

  const createInterestDatas = (
    interests: Event.Response.Interest[],
    counts: Event.Response.InterestCount[],
  ): FeedInterestData => {
    const newInterestDatas: FeedInterestData = { ...interestDatas };
    for (const index in interests) {
      newInterestDatas[`${interests[index].eventId}`] = {
        yn: interests[index].interestYn,
        count: counts[index].interestCount,
      };
    }
    return newInterestDatas;
  };

  const updateInterest = async (eventIds: number[]) => {
    const ynResult = await getInterestsMutate(eventIds);

    const countResult = await getInterestsCountMutate(eventIds);

    if (ynResult && countResult) {
      const data = createInterestDatas(ynResult, countResult);
      setInterestDatas(data);
    }
  };

  // 루프 제어
  useEffect(() => {
    if (showingCards !== null && showingCards?.length >= 3 && !isScrolling) {
      if (activeIndex <= 1) {
        swiperRef.current?.slideTo(showingCards.length + activeIndex, 0);
      }
      if (activeIndex >= showingCards.length + 2) {
        swiperRef.current?.slideTo(activeIndex - showingCards.length, 0);
      }
    }
  }, [activeIndex, cardDatas, isScrolling, showingCards]);

  const handleSlideChange = (nextIndex: number) => {
    if (nextIndex > activeIndex) setScrollDirection('down');
    else if (nextIndex < activeIndex) setScrollDirection('up');
    setActiveIndex(nextIndex);
  };

  // 화면 되돌아왔을때 상태 업데이트
  useEffect(() => {
    const key = showingCards[activeIndex - 2];
    const activeEventId = (cardDatas[`${key}`]?.dataInfo as Search.SearchEventResponse)?.event_id;
    if (!!activeEventId) updateInterest([activeEventId]);
  }, [visibleCount]);

  if (showingCards === null) return <></>;
  else if (showingCards.length <= 2)
    return (
      <ShoreScrollWrapper isOne={showingCards.length === 1}>
        {showingCards.map((key, index) => {
          const cardData = cardDatas[`${key}`];
          return (
            <FeedCard
              event={cardData.dataInfo as Search.SearchEventResponse}
              interestDatas={interestDatas}
              setInterestDatas={setInterestDatas}
            />
          );
        })}
      </ShoreScrollWrapper>
    );
  else
    return (
      <FeedScrollWrapper>
        {isScrolling && <BlockScreen />}
        <FeedSwiper
          direction="vertical"
          slidesPerView={slidesPerView}
          centeredSlides={true}
          spaceBetween={4}
          initialSlide={2}
          speed={200}
          virtual
          modules={[Virtual]}
          onSwiper={swiper => (swiperRef.current = swiper)}
          onSlideChange={swiper => handleSlideChange(swiper.activeIndex)}
          onTransitionStart={() => setIsIndexChanging(true)}
          onTransitionEnd={() => setIsIndexChanging(false)}
          style={{ height: '100vh' }}>
          {[
            showingCards[showingCards.length - 2],
            showingCards[showingCards.length - 1],
            ...showingCards,
            showingCards[0],
            showingCards[1],
          ].map((key, index) => {
            const cardData = cardDatas[`${key}`];
            return (
              <SwiperSlide key={`feed-card-${key}`} virtualIndex={index}>
                {cardData.dataType === 0 ? (
                  <FeedCard
                    event={cardData.dataInfo as Search.SearchEventResponse}
                    interestDatas={interestDatas}
                    setInterestDatas={setInterestDatas}
                  />
                ) : (
                  <HiddenCard
                    hiddenCard={hiddenCardDatas[`${cardData.dataInfo}`]}
                    hiddenCardDatas={hiddenCardDatas}
                    setHiddenCardDatas={setHiddenCardDatas}
                    activeIndex={activeIndex}
                    scrollDirection={scrollDirection}
                    swiperRef={swiperRef}
                    index={index}
                  />
                )}
              </SwiperSlide>
            );
          })}
        </FeedSwiper>
      </FeedScrollWrapper>
    );
};

export default FeedScroll;
