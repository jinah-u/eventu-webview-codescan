import { Container, Divider, Stack, styled } from '@mui/material';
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
import { useGetMonthlyEventList } from 'queries/useMonthlyEventQuery';
import mockEventCardThumbnail1 from 'assets/images/card/mock_event_card_thumbnail_1.png';
import mockEventCardThumbnail2 from 'assets/images/card/mock_event_card_thumbnail_2.png';
import mockEventCardThumbnail3 from 'assets/images/card/mock_event_card_thumbnail_3.png';
import mockBrandPrize1 from 'assets/images/brandPrizes/mock_brand_prize_1.png';
import mockBrandPrize2 from 'assets/images/brandPrizes/mock_brand_prize_2.png';
import mockBrandPrize3 from 'assets/images/brandPrizes/mock_brand_prize_3.png';
import mockMagazineMain1 from 'assets/images/pages/magazine/image_main_1.png';

const HomeContainer = styled(Container)(({ theme }) => ({
  padding: 0,
  background: theme.palette.black2.main,
}));
const HomeStack = styled(Stack)(() => ({}));
const Home = () => {
  const { data: monthlyEventList, refetch: refetchMonthlyEvent } = useGetMonthlyEventList();

  return (
    <HomeContainer>
      <HomeTopBanner />
      <HomeStack divider={<Divider />}>
        <HomeEventPrizeList
          listType="home"
          items={[
            { title: '아이패드', image: mockBrandPrize1 },
            { title: '에어팟', image: mockBrandPrize2 },
            { title: '맥북', image: mockBrandPrize3 },
            { title: '스타벅스 1만원권', image: mockBrandPrize1 },
            { title: '투썸플레이스 1만원권', image: mockBrandPrize2 },
            { title: '카페베네 1만원권', image: mockBrandPrize3 },
          ]}
        />
        <EventList
          listType="home"
          items={[
            {
              eventNm: '서울시민과 함께하는 시민참여 따릉이 재배치 이벤트',
              participants: 4,
              eventEndDt: dayjs(),
              eventApplyType: 1,
              eventContent: '',
              prizeList: ['스타벅스'],
              image: mockEventCardThumbnail1,
            },
            {
              eventNm: '신메뉴 출시기념 치킨 이벤트',
              participants: 512,
              eventEndDt: dayjs().add(1, 'day'),
              eventApplyType: 2,
              eventContent: '',
              prizeList: ['노랑통닭', '스타벅스'],
              image: mockEventCardThumbnail2,
            },
            {
              eventNm: '겨울 이벤트 참여하고 스키장가자!',
              participants: 32,
              eventEndDt: dayjs().add(2, 'day'),
              eventApplyType: 3,
              eventContent: '',
              prizeList: ['에어팟', '홍삼'],
              image: mockEventCardThumbnail3,
            },
          ]}
        />
        <MonthlyEventList
          listType="home"
          onFinish={() => {
            setTimeout(() => {
              refetchMonthlyEvent();
            }, 2000);
          }}
          items={monthlyEventList?.result?.list.map(item => {
            return {
              eventId: item.eventId,
              eventNm: item.eventNm,
              endDt: dayjs(item.eventApplyEndDtm * 1000),
              image: item.mainImgUrl,
            };
          })}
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
      </HomeStack>
      <Footer />
    </HomeContainer>
  );
};
export default Home;
