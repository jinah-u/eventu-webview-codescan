import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';
import * as Container from './component/Container';
import { EventUBtn, EventUIconBtn } from 'components';
import { Divider } from '@mui/material';
import { EventDetailStack } from './component/Stack';
import AspectRatioImage from 'components/image/AspectRatioImage';
import InfoBanner from './component/content/InfoBanner';
import Title from './component/content/Title';
import Content from './component/content/Content';
import Profile from './component/content/Profile';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { snackbarStore } from 'stores';
import { useEffect, useRef, useState } from 'react';
import { PostMessageService } from 'services';
import { ReactComponent as CheckIcon } from 'assets/icons/ico-animation-check.svg';
import useTimer from 'hooks/useTimer.hook';
import ApplyTooltip from './component/tooltip/ApplyTooltip';
import useVisibilityChange from 'hooks/useVisibilityChange.hook';
import { useModal, usePostMessage } from 'hooks';
import EventDetailHeader from './component/header/Header';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useEventLink } from 'hooks/useEventLink';
import { useThrottle } from 'hooks/useThrottle';
import AdEventBanner from './component/content/AdEventBanner';

const EventDetailPage = () => {
  const msgService = new PostMessageService();
  const { setUserProperty } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const { openToSnackbar } = snackbarStore();
  const { shareSheet } = usePostMessage(msgService);
  const { openExpiredContent } = useModal(msgService);
  const { start: startTooltipTimer, isCounting: isTooltipOpen } = useTimer({
    timeMillis: 3000,
  });
  const { visibleCount, hideCount } = useVisibilityChange({});
  const throttle = useThrottle();

  const eventDetail = useEventQuery.useGetEventDetailQuery(eventId);
  const isApplyStatus = useEventQuery.useGetIsEventApplyQuery(eventId);
  const { mutateAsync: setApplyStatus } = useEventQuery.useSetIsApplyQuery(eventId);
  const eventLinkHistory = useEventQuery.useGetEventLinkHistoryQuery(eventId);
  const { mutateAsync: registerLinkHistory } =
    useEventQuery.useRegisterEventLinkHistoryQuery(eventId);

  const { logAnalyticsEvent } = usePostMessage(msgService);

  const isLinked = !!eventLinkHistory.data && eventLinkHistory.data.length > 0;
  const [isLinkedThisTime, setIsLinkedThisTime] = useState(false);
  const isApplied = isApplyStatus.data?.applyYn === 'Y';
  const [isAppliedThisTime, setIsAppliedThisTime] = useState(false);

  const eventLink = useEventLink(msgService);

  const applyCount = useRef(0);

  //firebase analytics 이벤트 상세정보 페이지 조회시
  useEffect(() => {
    if (eventDetail?.data) {
      logAnalyticsEvent({
        eventName: 'view_event',
        params: { event_Id: eventId },
      });

      if (applyCount.current === 0) applyCount.current = eventDetail.data.eventApplicants;
    }
  }, [eventDetail?.data]);

  // open tooltip
  useEffect(() => {
    (() => {
      if (isApplied) return;
      if (isAppliedThisTime) return;
      if (!isLinkedThisTime) return;
      if (visibleCount === 0 || hideCount === 0) return;
      if (visibleCount !== hideCount) return;

      startTooltipTimer();
    })();
  }, [isApplied, isAppliedThisTime, isLinkedThisTime, visibleCount, hideCount]);

  useEffect(() => {
    if (eventDetail.isError) {
      const cause = eventDetail.error.cause as any;
      if (cause && cause.code === '200101') {
        openExpiredContent().then(() => {
          navigate(-1);
        });
      }
    }
  }, [eventDetail.isError]);

  const handleClickLink = throttle(async () => {
    logAnalyticsEvent({
      eventName: 'click_participate_event',
      params: { event_id: eventId },
    });

    const hasOpened = await eventLink.open(
      eventDetail.data!.eventApplyUrl,
      eventDetail.data!.eventNm,
    );

    if (hasOpened) {
      await registerLinkHistory();
      setIsLinkedThisTime(true);
    }
  }, 500);

  const handleClickApply = throttle(async () => {
    const result = await setApplyStatus(!isApplied);
    const earnedPoint = result.earnedPoint;
    const earnedPointString = earnedPoint.toLocaleString();

    if (result.applyYn === 'Y') {
      setUserProperty({ key: 'last_participate_event', value: eventDetail?.data?.eventId });
      setIsAppliedThisTime(true);
      openToSnackbar(
        earnedPoint ? `이벤트 참여완료! ${earnedPointString}P 적립되었어요` : `이벤트 참여완료!`,
      );
      eventDetail.data.eventApplicants = eventDetail?.data.eventApplicants + 1;

      logAnalyticsEvent({
        eventName: 'complete_participate_event',
        params: { event_id: eventDetail?.data?.eventId },
      });
    } else {
      isApplied
        ? (eventDetail.data.eventApplicants = eventDetail?.data.eventApplicants - 1)
        : (eventDetail.data.eventApplicants = applyCount.current);
    }
  }, 500);

  const handleClickShare = async () => {
    const content = '[이벤트U] 세상의 모든 이벤트';
    const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/event/${eventId}`;

    //firebase analytics 이벤트 상세정보에서 [공유하기] 버튼 클릭시
    logAnalyticsEvent({
      eventName: 'click_share',
      params: { event_id: eventId },
    });

    shareSheet({ message: [content, url].join('\n') });
  };

  return (
    <>
      {eventDetail.data && (
        <Container.PageContainer>
          <Container.ContentContainer>
            <EventDetailHeader eventDetail={eventDetail} />
            {eventDetail.data.eventType === 'AD' &&
              eventDetail.data.pointLimitReachedYn === 'N' &&
              eventDetail.data.point > 0 && <AdEventBanner point={eventDetail.data.point} />}
            <AspectRatioImage src={eventDetail.data?.eventImageUrl} ratio={{ x: 360, y: 360 }} />
            <InfoBanner eventDetail={eventDetail} />
            <EventDetailStack divider={<Divider />}>
              <Title eventDetail={eventDetail} />
              <Content eventDetail={eventDetail} />
              <Profile eventDetail={eventDetail} />
            </EventDetailStack>
          </Container.ContentContainer>
          <Container.FooterContainer>
            <EventUIconBtn
              outline
              onClick={handleClickShare}
              style={{ borderColor: 'transparent' }}>
              <ShareIcon />
            </EventUIconBtn>
            <ApplyTooltip open={isTooltipOpen}>
              <EventUBtn
                disabled={!isLinked}
                onClick={handleClickApply}
                buttontype="primaryFilled2"
                fullWidth>
                참여완료
                {isApplied && <CheckIcon width={16} height={16} />}
              </EventUBtn>
            </ApplyTooltip>
            <EventUBtn
              disabled={!eventDetail.data}
              onClick={handleClickLink}
              buttontype="primaryFilled"
              fullWidth>
              참여하기
            </EventUBtn>
          </Container.FooterContainer>
        </Container.PageContainer>
      )}
    </>
  );
};

export default EventDetailPage;
