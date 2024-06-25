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
import { useRoute } from '../../hooks';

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
            { title: '아이패드' },
            { title: '에어팟' },
            { title: '맥북' },
            { title: '스타벅스 1만원권' },
            { title: '투썸플레이스 1만원권' },
            { title: '카페베네 1만원권' },
          ]}
        />
        <EventList
          listType="home"
          items={[
            {
              eventNm:
                '이트1 2줄이상 글자수 초과 테스트용 2줄이상 글자수 초과 테스트용 2줄이상 글자수 초과 테스트용',
              paticipants: 30,
              eventEndDt: dayjs().add(7, 'day'),
              eventApplyType: 1,
              eventContent: '',
              prizeList: ['test1', 'test2'],
            },
            {
              eventNm: '이벤트2',
              paticipants: 30,
              eventEndDt: dayjs().add(7, 'day'),
              eventApplyType: 1,
              eventContent: '',
              prizeList: ['test1', 'test2'],
            },
            {
              eventNm: '이벤트3',
              paticipants: 30,
              eventEndDt: dayjs().add(7, 'day'),
              eventApplyType: 1,
              eventContent: '',
              prizeList: ['test1', 'test2'],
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
              prizes: [{ title: '상품1' }, { title: '상품2' }, { title: '상품3' }],
            },
          ]}
        />
      </HomeStack>
      <Footer />
    </HomeContainer>
  );
};
export default Home;
