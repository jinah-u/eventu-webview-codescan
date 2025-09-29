import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import MonthlyEventCard from '../../../components/cards/MonthlyEventCard';
import { useGetHomeMonthlyEvent } from 'queries/useMonthlyEventQuery';
import dayjs from 'dayjs';
import { ReactComponent as ConfettiIcon } from 'assets/icons/ico_confetti.svg';
import { MonthlyEventSkeleton } from 'components/skeletons/MonthlyEventSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { PostMessageService } from '../../../services';
import { usePostMessage } from '../../../hooks';
import AdBanner from 'components/ads/banner';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';

const HomeMonthlyEventList = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();

  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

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
            onClickLink={() => {
              logAnalyticsEvent({ eventName: 'click_promolist_page' });
              navigate(`/eventHub`);
            }}
          />
          <MonthlyEventCard
            eventId={monthlyEvent.result.eventId}
            eventNm={monthlyEvent.result.eventNm}
            endDt={dayjs(monthlyEvent?.result.eventApplyEndDtm * 1000)}
            image={monthlyEvent?.result.mainImgUrl}
            onFinish={handleFinish}
            style={{ marginBottom: 16 }}
          />
          <AdBanner
            placementCd={isLogin ? '201005' : '201006'}
            sspVariant="nameTag"
            style={{ borderRadius: 20, overflow: 'hidden' }}
          />
        </HomeList>
      )}
    </>
  );
};
export default HomeMonthlyEventList;
