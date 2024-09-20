import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import MonthlyEventCard from '../../../components/cards/MonthlyEventCard';
import { styled } from '@mui/material';
import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';
import { useGetHomeMonthlyEventList } from 'queries/useMonthlyEventQuery';
import dayjs from 'dayjs';
import { ReactComponent as FireworkIcon } from 'assets/icons/ico_firework.svg';

const MonthlyEventContent = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
});
const HomeMonthlyEventList = () => {
  const { data: monthlyEvent, refetch: refetchMonthlyEvent } = useGetHomeMonthlyEventList();

  const handleFinish = () => {
    setTimeout(() => {
      refetchMonthlyEvent();
    }, 2000);
  };

  return (
    monthlyEvent &&
    monthlyEvent.result && (
      <HomeList>
        <HomeListHeader title="매월 진행되는 경품 이벤트" titleIcon={<FireworkIcon />} />
        <MonthlyEventContent>
          <MonthlyEventCard
            eventId={monthlyEvent.result.eventId}
            eventNm={monthlyEvent.result.eventNm}
            endDt={dayjs(monthlyEvent?.result.eventApplyEndDtm * 1000)}
            image={monthlyEvent?.result.mainImgUrl}
            onFinish={handleFinish}
          />
          <OneClickComponentBanner />
        </MonthlyEventContent>
      </HomeList>
    )
  );
};
export default HomeMonthlyEventList;
