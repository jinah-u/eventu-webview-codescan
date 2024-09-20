import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import MonthlyEventCard from '../../../components/cards/MonthlyEventCard';
import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';
import { useGetHomeMonthlyEventList } from 'queries/useMonthlyEventQuery';
import dayjs from 'dayjs';
import { ReactComponent as FireworkIcon } from 'assets/icons/ico_firework.svg';
import { MonthlyEventSkeleton } from 'components/skeletons/MonthlyEventSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';

const HomeMonthlyEventList = () => {
  const {
    data: monthlyEvent,
    isLoading,
    refetch: refetchMonthlyEvent,
  } = useGetHomeMonthlyEventList();

  const handleFinish = () => {
    setTimeout(() => {
      refetchMonthlyEvent();
    }, 2000);
  };

  return (
    <HomeList>
      {isLoading && (
        <>
          <HomeListHeaderSkeleton />
          <MonthlyEventSkeleton />
        </>
      )}
      {!isLoading && monthlyEvent && monthlyEvent.result && (
        <>
          <HomeListHeader title="매월 진행되는 경품 이벤트" titleIcon={<FireworkIcon />} />
          <MonthlyEventCard
            eventId={monthlyEvent.result.eventId}
            eventNm={monthlyEvent.result.eventNm}
            endDt={dayjs(monthlyEvent?.result.eventApplyEndDtm * 1000)}
            image={monthlyEvent?.result.mainImgUrl}
            onFinish={handleFinish}
            style={{ marginBottom: 16 }}
          />
        </>
      )}
      <OneClickComponentBanner />
    </HomeList>
  );
};
export default HomeMonthlyEventList;
