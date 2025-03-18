import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import MonthlyEventCard from '../../../components/cards/MonthlyEventCard';
import OneClickComponentBanner from 'components/banners/OneClickComponentBanner';
import { useGetHomeMonthlyEvent } from 'queries/useMonthlyEventQuery';
import dayjs from 'dayjs';
import { ReactComponent as ConfettiIcon } from 'assets/icons/ico_confetti.svg';
import { MonthlyEventSkeleton } from 'components/skeletons/MonthlyEventSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';

const HomeMonthlyEventList = () => {
  const navigate = useCustomNavigate();
  const { data: monthlyEvent, isLoading /*refetch: refetchMonthlyEvent*/ } =
    useGetHomeMonthlyEvent();

  const handleFinish = () => {
    setTimeout(() => {
      // refetchMonthlyEvent();
      window.location.reload();
    }, 2000);
  };

  return (
    <>
      {isLoading && (
        <HomeList>
          <HomeListHeaderSkeleton />
          <MonthlyEventSkeleton />
        </HomeList>
      )}
      {!isLoading && monthlyEvent && monthlyEvent.result && (
        <HomeList>
          <HomeListHeader
            title="매월 진행되는 경품 이벤트"
            titleIcon={<ConfettiIcon />}
            link="더보기"
            onClickLink={() => navigate(`/eventHub`)}
          />
          <MonthlyEventCard
            eventId={monthlyEvent.result.eventId}
            eventNm={monthlyEvent.result.eventNm}
            endDt={dayjs(monthlyEvent?.result.eventApplyEndDtm * 1000)}
            image={monthlyEvent?.result.mainImgUrl}
            onFinish={handleFinish}
            style={{ marginBottom: 16 }}
          />
          <OneClickComponentBanner />
        </HomeList>
      )}
    </>
  );
};
export default HomeMonthlyEventList;
