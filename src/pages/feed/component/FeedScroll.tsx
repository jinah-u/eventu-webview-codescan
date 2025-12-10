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

const cardDataDummy: FeedCardDataMap = {
  '1': {
    dataType: 0,
    dataInfo: {
      event_id: 70774,
      event_nm: '가아다라마바',
      apply_type_id: 15,
      apply_type_nm: '댓글',
      apply_platform_id: 3,
      apply_platform_nm: '인스타그램',
      event_start_dt: 1753282800,
      event_end_dt: 1782831600,
      keyword_ids: null,
      keyword_nms: '[메가커피]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/02/25/638c8249-30af-4306-93f1-e958fde2bed8.PNG',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 11,
    },
  },
  '2': {
    dataType: 0,
    dataInfo: {
      event_id: 70980,
      event_nm: '임시저장테스트틑트ㅡ',
      apply_type_id: 15,
      apply_type_nm: '댓글',
      apply_platform_id: 3,
      apply_platform_nm: '인스타그램',
      event_start_dt: 1765206000,
      event_end_dt: 1765551600,
      keyword_ids: null,
      keyword_nms: '[메가MGC커피 E쿠폰 10만원권]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/2025/02/24/6806901d-e3af-4800-a8c3-a1031c90a6fa.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 0,
    },
  },
  '3': {
    dataType: 0,
    dataInfo: {
      event_id: 11871,
      event_nm: '[이벤트U 타임어택] 타임캡슐100',
      apply_type_id: 14,
      apply_type_nm: '기타',
      apply_platform_id: 6,
      apply_platform_nm: '기타',
      event_start_dt: 1756825200,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[설빙]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/08/27/7cafb82a-0737-447f-97dd-92e9d5dbfaf9.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 11,
    },
  },
  '4': {
    dataType: 0,
    dataInfo: {
      event_id: 70940,
      event_nm: '더현대서울 크리스마스 하우스 오픈',
      apply_type_id: 1,
      apply_type_nm: '팔로우ㆍ구독',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1761922800,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[스타벅스]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/2025/11/19/46738100-a766-4720-bc52-c3642643440a.gif',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 3,
    },
  },
  '5': {
    dataType: 1,
    dataInfo: 1,
  },
  '6': {
    dataType: 0,
    dataInfo: {
      event_id: 70974,
      event_nm: '마감일이 12/10',
      apply_type_id: 11,
      apply_type_nm: '공유ㆍ초대',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1765119600,
      event_end_dt: 1765292400,
      keyword_ids: null,
      keyword_nms: '[스타벅스 아메리카노]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/2025/02/24/3d675ce3-24f0-4f64-a22d-3065414b1cba.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 0,
    },
  },
  '7': {
    dataType: 0,
    dataInfo: {
      event_id: 70791,
      event_nm: '닭닭닭',
      apply_type_id: 2,
      apply_type_nm: '단순응모',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1753628400,
      event_end_dt: 1782918000,
      keyword_ids: null,
      keyword_nms: '[메가커피]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/02/24/e4eec748-d869-467b-9494-607df4e54925.jpg',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 6,
    },
  },
  '8': {
    dataType: 0,
    dataInfo: {
      event_id: 70173,
      event_nm: 'Hshdhwhfjsj',
      apply_type_id: 3,
      apply_type_nm: '체험단ㆍ샘플',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1740754800,
      event_end_dt: 1804258800,
      keyword_ids: null,
      keyword_nms: '[스타벅스]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/02/24/c55cb9ee-432e-4493-9e9b-afc4cf05402e.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 7,
    },
  },
  '9': {
    dataType: 0,
    dataInfo: {
      event_id: 70948,
      event_nm: '[이벤트유] 크리스마스 1,000,000P 응모!',
      apply_type_id: 14,
      apply_type_nm: '기타',
      apply_platform_id: 6,
      apply_platform_nm: '기타',
      event_start_dt: 1764514800,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[포인트/마일리지]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/2025/11/26/9b47469a-4881-45fd-bcd3-bcd45bace4f6.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 0,
    },
  },
  '10': {
    dataType: 0,
    dataInfo: {
      event_id: 70973,
      event_nm: '마감일이 12/11',
      apply_type_id: 1,
      apply_type_nm: '팔로우ㆍ구독',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1765119600,
      event_end_dt: 1765378800,
      keyword_ids: null,
      keyword_nms: '[경품]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/event_default_3_360.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 1,
    },
  },
  '11': {
    dataType: 1,
    dataInfo: 2,
  },
  '12': {
    dataType: 0,
    dataInfo: {
      event_id: 11872,
      event_nm: '[이벤트U 타임어택] 위클리 릴레이 어택',
      apply_type_id: 14,
      apply_type_nm: '기타',
      apply_platform_id: 6,
      apply_platform_nm: '기타',
      event_start_dt: 1756825200,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[설빙]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/08/27/fda4e3bd-9174-4ea3-8955-cc2ae8ba1ac6.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 16,
    },
  },
  '13': {
    dataType: 0,
    dataInfo: {
      event_id: 70975,
      event_nm: '마감일이 1209',
      apply_type_id: 15,
      apply_type_nm: '댓글',
      apply_platform_id: 2,
      apply_platform_nm: '유튜브',
      event_start_dt: 1765119600,
      event_end_dt: 1765206000,
      keyword_ids: null,
      keyword_nms: '[아아]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/event_default_2_360.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 1,
    },
  },
  '14': {
    dataType: 0,
    dataInfo: {
      event_id: 70830,
      event_nm: '[이벤트U 타임어택] 타임캡슐100',
      apply_type_id: 14,
      apply_type_nm: '기타',
      apply_platform_id: 6,
      apply_platform_nm: '기타',
      event_start_dt: 1756825200,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[포인트/마일리지]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/08/27/7cafb82a-0737-447f-97dd-92e9d5dbfaf9.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 1,
    },
  },
  '15': {
    dataType: 0,
    dataInfo: {
      event_id: 19993,
      event_nm: '9명',
      apply_type_id: 2,
      apply_type_nm: '단순응모',
      apply_platform_id: 1,
      apply_platform_nm: '웹사이트',
      event_start_dt: 1736089200,
      event_end_dt: 1833894000,
      keyword_ids: null,
      keyword_nms: '[9명],[스,타,벅,스,여,]',
      thumbnail_img_url: 'https://dev-bimg.eventu.co.kr/images/event/main/event_default_1_720.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 19,
    },
  },
  '16': {
    dataType: 1,
    dataInfo: 3,
  },
  '17': {
    dataType: 0,
    dataInfo: {
      event_id: 70941,
      event_nm: '와 푸른 뱀의 해!',
      apply_type_id: 15,
      apply_type_nm: '댓글',
      apply_platform_id: 2,
      apply_platform_nm: '유튜브',
      event_start_dt: 1763478000,
      event_end_dt: 1769612400,
      keyword_ids: null,
      keyword_nms: '[행복]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/thumbnail/2025/11/19/4c8c722e-5275-42dd-bbdb-42a9bbeee72d.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 2,
    },
  },
  '18': {
    dataType: 0,
    dataInfo: {
      event_id: 70829,
      event_nm: '[이벤트U 타임어택] 위클리 릴레이 어택',
      apply_type_id: 14,
      apply_type_nm: '기타',
      apply_platform_id: 6,
      apply_platform_nm: '기타',
      event_start_dt: 1756825200,
      event_end_dt: 1767106800,
      keyword_ids: null,
      keyword_nms: '[포인트/마일리지]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/08/27/fda4e3bd-9174-4ea3-8955-cc2ae8ba1ac6.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 4,
    },
  },
  '19': {
    dataType: 0,
    dataInfo: {
      event_id: 70809,
      event_nm: '메머드커피 마감임박',
      apply_type_id: 16,
      apply_type_nm: '설문조사ㆍ투표',
      apply_platform_id: 5,
      apply_platform_nm: '페이스북',
      event_start_dt: 1754578800,
      event_end_dt: 1785510000,
      keyword_ids: null,
      keyword_nms: '[메머드커피]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/2025/02/24/d19348c0-ca3f-4079-ace7-afcb7b084149.png',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 2,
    },
  },
  '20': {
    dataType: 0,
    dataInfo: {
      event_id: 19994,
      event_nm: '99명',
      apply_type_id: 2,
      apply_type_nm: '단순응모',
      apply_platform_id: 2,
      apply_platform_nm: '유튜브',
      event_start_dt: 1736089200,
      event_end_dt: 1767366000,
      keyword_ids: null,
      keyword_nms: '[99명]',
      thumbnail_img_url:
        'https://dev-bimg.eventu.co.kr/images/event/main/9d25b3f9-56d5-4b07-a98a-7e63fe5809ab.jpeg',
      block_yn: null,
      delete_yn: null,
      register_member_id: 0,
      total_apply_member_cnt: 108,
    },
  },
};

const showingCardsDummy: FeedShowingCardList = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

const hiddenCardDummy: FeedHiddenCardMap = {
  '1': {
    id: 1,
    color: 'blue',
    isGavePoint: false,
    isShow: true,
  },
  '2': {
    id: 2,
    color: 'blue',
    isGavePoint: false,
    isShow: true,
  },
  '3': {
    id: 3,
    color: 'pink',
    isGavePoint: false,
    isShow: true,
  },
};

type FeedInterestData = {
  [key: string]: Feed.InterestData;
};

type FeedCardDataMap = { [key: string]: Feed.CardData };

type FeedShowingCardList = number[] | null;

type FeedHiddenCardMap = { [key: string]: Feed.HiddenCardItem };

const FeedScroll = () => {
  const swiperRef = useRef<any>(null); // Swiper 인스턴스 참조

  // 데이터 호출 상태값
  const [totalEventCnt, setTotalEventCnt] = useState<number | null>(null);
  const [showingCards, setShowingCards] = useState<FeedShowingCardList>(showingCardsDummy);
  const [cardDatas, setCardDatas] = useState<FeedCardDataMap>(cardDataDummy);
  useEffect(() => {}, [cardDatas]);
  const [hiddenCardDatas, setHiddenCardDatas] = useState<FeedHiddenCardMap>(hiddenCardDummy);
  useEffect(() => {}, []);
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

  // 필수 초기값 세팅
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
      viewFeedMutate();
    }
  }, []);

  // 총 이벤트 수 가져오기
  useEffect(() => {
    if (randomSeed > 0 && totalEventCnt === null)
      updateEvents(1).then(res => {
        if (!!res) setTotalEventCnt(res.totalVal);
      });
  }, [randomSeed, totalEventCnt]);

  // 이벤트 or 히든카드 디폴트 목록 생성
  useEffect(() => {
    if (totalEventCnt !== null) {
      const newCardDatas: { [key: string]: Feed.CardData } = { ...cardDatas };
      const newHiddenCardDatas: { [key: string]: Feed.HiddenCardItem } = {};
      let cardKeyIdx = 1;
      let hiddenCardKeyIdx = 1;

      for (let i = 1; i <= totalEventCnt; i++) {
        newCardDatas[`${cardKeyIdx}`] = {
          dataType: 0,
          dataInfo: newCardDatas[`${cardKeyIdx}`]?.dataInfo || null,
        };
        if (i % 9 === 0 || i % 9 === 4) {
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
            if (i < 4) {
              newCardDatas[`${(page - 1) * 11 + i + 1}`] = {
                dataType: 0,
                dataInfo: newEventDatas[i],
              };
            } else {
              newCardDatas[`${(page - 1) * 11 + i + 2}`] = {
                dataType: 0,
                dataInfo: newEventDatas[i],
              };
            }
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
    // const ynResult = interestDummy;

    const countResult = await getInterestsCountMutate(eventIds);
    // const countResult = countDummy;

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
