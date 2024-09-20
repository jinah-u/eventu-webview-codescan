import EventUTypography from 'components/typography/EventUTypography';
import ListContainer from '../../../components/lists/ListContainer';
import MonthlyEventCard from '../../../components/cards/MonthlyEventCard';
import { styled } from '@mui/material';
import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';
import { useGetHomeMonthlyEvent } from 'queries/useMonthlyEventQuery';
import dayjs from 'dayjs';
import { ReactComponent as FireworkIcon } from 'assets/icons/ico_firework.svg';

const MonthlyEventContent = styled('div')({
  display: 'grid',
  gap: 16,
  padding: '0 20px',
});
const HomeMonthlyEventList = () => {
  const { data: monthlyEvent, refetch: refetchMonthlyEvent } = useGetHomeMonthlyEvent();

  const handleFinish = () => {
    setTimeout(() => {
      refetchMonthlyEvent();
    }, 2000);
  };

  return (
    monthlyEvent &&
    monthlyEvent.result &&
    monthlyEvent.result.eventId > 0 && (
      <ListContainer title="매월 진행되는 경품 이벤트" titleIcon={<FireworkIcon />}>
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
      </ListContainer>
    )
  );
};
export default HomeMonthlyEventList;
