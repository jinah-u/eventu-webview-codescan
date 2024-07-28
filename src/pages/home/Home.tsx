import * as S from './Home.style';
import { Divider } from '@mui/material';
import {
  EventList,
  Footer,
  HomeEventPrizeList,
  HomeTopBanner,
  MagazineCardTitle,
  MagazineList,
  MonthlyEventList,
} from 'components';
import dayjs from 'dayjs';
import { useGetHomeMonthlyEventList } from 'queries/useMonthlyEventQuery';
import mockBrandPrize1 from 'assets/images/brandPrizes/mock_brand_prize_1.png';
import mockBrandPrize2 from 'assets/images/brandPrizes/mock_brand_prize_2.png';
import mockBrandPrize3 from 'assets/images/brandPrizes/mock_brand_prize_3.png';
import mockMagazineMain1 from 'assets/images/pages/magazine/image_main_1.png';
import useSearchQuery from 'queries/useSearchQuery';
import { useEffect, useState } from 'react';
import { useAppStorage } from 'hooks';
import { SearchEventResponse } from 'Search';
import { PostMessageService } from 'services';
import useHomeModal from './component/modal/homeModal.hook';
import {
  BANNER_LIST,
  HOME_BANNER_APP_STORAGE_KEY,
  HOME_BANNER_SESSION_STORAGE_KEY,
} from 'constants/home';
import { dateTimeUtils } from 'utils';
import { useCustomNavigate } from '../../hooks/useCustomNavigate';

const Home = () => {
  const service = new PostMessageService();
  const { openHomeBanner } = useHomeModal(service);
  const appStorage = useAppStorage();

  const popularKeywords = useSearchQuery.useGetPopularKeywords();
  const { mutateAsync: search } = useSearchQuery.useGetSearchResultQuery();
  const { data: monthlyEvent, refetch: refetchMonthlyEvent } = useGetHomeMonthlyEventList();

  const [endlineTotal, setEndlineTotal] = useState<number>(0);
  const [endlineEventList, setEndlineEventList] = useState<SearchEventResponse[]>();

  // const navigate = useRoute();
  const navigate = useCustomNavigate();

  // 홈 바텀시트 배너
  useEffect(() => {
    const isOpened = !!sessionStorage.getItem(HOME_BANNER_SESSION_STORAGE_KEY);
    if (isOpened) return;

    sessionStorage.setItem(HOME_BANNER_SESSION_STORAGE_KEY, 'true');
    (async () => {
      const storageValue = service.isWebView
        ? await appStorage.getItem(HOME_BANNER_APP_STORAGE_KEY)
        : localStorage.getItem(HOME_BANNER_APP_STORAGE_KEY);
      if (storageValue) {
        const { timestamp } = JSON.parse(String(storageValue)) as AppStorage.HomeBannerData;
        if (dateTimeUtils.toZero(dayjs()).unix() < timestamp) {
          return;
        }
      }

      const isCancel = await openHomeBanner(BANNER_LIST);
      if (isCancel) {
        // appStorage에 저장할 데이터
        const homeBannerStorageData: AppStorage.HomeBannerData = {
          timestamp: dayjs().unix(),
        };
        // 현재 타임스탬프를 앱스토리지에 저장
        service.isWebView
          ? await appStorage.setItem(
              HOME_BANNER_APP_STORAGE_KEY,
              JSON.stringify(homeBannerStorageData),
            )
          : localStorage.setItem(
              HOME_BANNER_APP_STORAGE_KEY,
              JSON.stringify(homeBannerStorageData),
            );
      }
    })();
  }, [appStorage, openHomeBanner, service.isWebView]);

  // 마감임박 이벤트 조회
  useEffect(() => {
    search({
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
        'keyword_ids',
        'keyword_nms',
        'thumbnail_img_url',
        'block_yn',
        'delete_yn',
      ],
      size: 3,
    }).then(res => {
      setEndlineTotal(res.result.hits.total.value);
      setEndlineEventList(res.result.hits.hits.map((item: any) => ({ ...item._source })));
    });
  }, [search]);

  const handleClickBrandPrize = (keywordId: number) => {
    //navigate({ pathname: 'popular', option: { pathParams: { keywordId } } });

    navigate(`'/event/popular/${keywordId}'`);
  };

  return (
    <S.HomeContainer>
      <HomeTopBanner />
      <S.HomeStack divider={<Divider />}>
        <HomeEventPrizeList
          listType="home"
          items={
            !!popularKeywords.data
              ? popularKeywords.data.slice(0, 7).map((popularKeyword, idx) => ({
                  title: popularKeyword.keywordNm,
                  // image: popularKeyword.thumbnailImgUrl,
                  image: [mockBrandPrize1, mockBrandPrize2, mockBrandPrize3][idx % 3],
                  onClick: () => handleClickBrandPrize(popularKeyword.keywordId),
                }))
              : []
          }
        />

        <EventList
          listType="home"
          items={endlineEventList?.map(item => ({
            eventNm: item.event_nm,
            participants: 0,
            eventEndDt: item.event_end_dt ? dayjs.unix(item.event_end_dt) : dayjs(),
            eventApplyType: item.apply_type_id || 0,
            eventApplyPlatform: item.apply_platform_id || 0,
            image: item.thumbnail_img_url,
            prizeList: !!item.keyword_nms
              ? item.keyword_nms.split(',').map(nm => nm.substring(1, nm.length - 1))
              : [],
            onClick: () => {
              navigate(`/event/${item.event_id}`);
            },
          }))}
          total={endlineTotal}
        />

        <MonthlyEventList
          listType="home"
          onFinish={() => {
            setTimeout(() => {
              refetchMonthlyEvent();
            }, 2000);
          }}
          items={
            monthlyEvent?.result && [
              {
                eventId: monthlyEvent?.result.eventId,
                eventNm: monthlyEvent?.result.eventNm,
                endDt: dayjs(monthlyEvent?.result.eventApplyEndDtm * 1000),
                image: monthlyEvent?.result.mainImgUrl,
              },
            ]
          }
        />

        <MagazineList
          listType="home"
          title={
            <MagazineCardTitle
              title={'매거진'}
              menuList={[
                { name: '겨울', to: '' },
                { name: '애플', to: '' },
                { name: '설날', to: '' },
              ]}
            />
          }
          items={[
            {
              title: '추운 겨울, 따뜻하게 만들어줄 이벤트',
              prizes: [
                { title: '아이패드', image: mockBrandPrize1 },
                { title: '에어팟', image: mockBrandPrize2 },
                { title: '맥북', image: mockBrandPrize3 },
              ],
              mainImg: mockMagazineMain1,
            },
          ]}
        />
      </S.HomeStack>
      <Footer />
    </S.HomeContainer>
  );
};
export default Home;
