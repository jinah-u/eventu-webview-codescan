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
import { useEffect, useState } from 'react';
import useDetailModal from './component/modal/useDetailModal.hook';
import { PostMessageService } from 'services';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_check.svg';
import useTimer from 'hooks/useTimer.hook';
import ApplyTooltip from './component/tooltip/ApplyTooltip';
import useVisibilityChange from 'hooks/useVisibilityChange.hook';
import { usePostMessage } from 'hooks';
import EventDetailHeader from './component/header/Header';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useGetMemberProfile } from 'queries/useMemberQuery';

const EventDetailPage = () => {
  const msgService = new PostMessageService();

  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const eventDetail = useEventQuery.useGetEventDetailQuery(eventId);
  const memberProfile = useGetMemberProfile(eventDetail.data?.registerMemberId || 0);
  const eventLinkHistory = useEventQuery.useGetEventLinkHistoryQuery(eventId);
  const eventApplyHistory = useEventQuery.useGetEventApplyHistoryQuery(eventId);
  const { mutateAsync: registerLinkHistory } =
    useEventQuery.useRegisterEventLinkHistoryQuery(eventId);
  const { mutateAsync: registerApplyHistory } =
    useEventQuery.useRegisterEventApplyHistoryQuery(eventId);

  const { openToSnackbar } = snackbarStore();
  const { shareSheet } = usePostMessage(msgService);
  const { openAlertNotFound, openModalEventLink } = useDetailModal(msgService);
  const { start: startTooltipTimer, isCounting: isTooltipOpen } = useTimer({
    timeMillis: 3000,
  });
  const { visibleCount, hideCount } = useVisibilityChange({});

  const [isLinked, setIsLinked] = useState(false);
  const [isLinkedThisTime, setIsLinkedThisTime] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  // setIsLinked
  useEffect(() => {
    const hist = eventLinkHistory.data;
    if (hist && hist.length > 0) {
      setIsLinked(true);
    }
  }, [eventLinkHistory.data]);

  // setIsApplied
  useEffect(() => {
    const hist = eventApplyHistory.data;
    if (hist && hist.length > 0) {
      setIsApplied(true);
    }
  }, [eventApplyHistory.data]);

  // open tooltip
  useEffect(() => {
    (() => {
      if (isApplied) return;
      if (!isLinkedThisTime) return;
      if (visibleCount === 0 || hideCount === 0) return;
      if (visibleCount !== hideCount) return;

      startTooltipTimer();
    })();
  }, [isApplied, isLinkedThisTime, visibleCount, hideCount]);

  useEffect(() => {
    if (!eventDetail.isLoading && !eventDetail.data) {
      openAlertNotFound().then(() => {
        navigate(-1);
      });
    }
  }, [eventDetail.data, eventDetail.isLoading]);

  // handlers
  const handleClickLink = async () => {
    await registerLinkHistory();
    await openModalEventLink(eventDetail.data!.eventApplyUrl);

    setIsLinkedThisTime(true);
  };

  const handleClickApply = async () => {
    const result = await registerApplyHistory();
    result?.pointHistoryId && openToSnackbar('이벤트 참여완료 포인트를 획득했어요');
  };

  const handleClickShare = async () => {
    const content = '[이벤트U] 세상의 모든 이벤트';
    const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/event/${eventId}`;

    shareSheet({ message: [content, url].join('\n') });
  };

  const handleClickProfile = () => {
    if (eventDetail.isLoading || memberProfile.isLoading) return;

    const isMine = eventDetail.data?.isMineYn === 'Y';
    const isInvalidMember = memberProfile.data?.code === '100101';
    if (isMine || isInvalidMember) return;

    const memberId = eventDetail.data?.registerMemberId;
    navigate(`/event/author/${memberId}`);
  };

  return (
    <Container.PageContainer>
      <Container.ContentContainer>
        <EventDetailHeader eventDetail={eventDetail} />
        <AspectRatioImage src={eventDetail.data?.eventImageUrl} ratio={{ x: 360, y: 400 }} />
        <InfoBanner eventDetail={eventDetail.data} />
        <EventDetailStack divider={<Divider />}>
          <Title eventDetail={eventDetail.data} />
          <Content eventDetail={eventDetail.data} />
          <Profile
            nickname={
              memberProfile.data?.code === '100101'
                ? '탈퇴한 사용자'
                : memberProfile.data?.result?.nickname
            }
            profileImgUrl={memberProfile.data?.result?.profileImgUrl}
            isLoading={memberProfile.isLoading || eventDetail.isLoading}
            onClick={handleClickProfile}
          />
        </EventDetailStack>
      </Container.ContentContainer>
      <Container.FooterContainer>
        <EventUIconBtn onClick={handleClickShare} outline style={{ width: 56, height: 56 }}>
          <ShareIcon />
        </EventUIconBtn>
        <ApplyTooltip open={isTooltipOpen}>
          <EventUBtn
            disabled={!isLinked || isApplied}
            onClick={handleClickApply}
            buttontype="primaryOutline"
            fullWidth>
            참여완료
            {isApplied && <CheckIcon width={20} height={20} />}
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
  );
};

export default EventDetailPage;
