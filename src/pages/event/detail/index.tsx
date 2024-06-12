import useEventQuery from 'queries/useEventQuery';
import { useParams } from 'react-router-dom';
import * as Container from './component/Container';
import { EventUBtn, EventUIconBtn } from 'components';
import { Divider, Menu, MenuItem } from '@mui/material';
import { EventDetailStack } from './component/Stack';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { EventService } from 'services/eventService';
import InfoBanner from './component/content/InfoBanner';
import { imgSrc } from 'constants/eventDetail';
import Title from './component/content/Title';
import Content from './component/content/Content';
import Profile from './component/content/Profile';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { snackbarStore } from 'stores';
import { useEffect, useState } from 'react';
import useDetailModal from './component/modal/useDetailModal.hook';
import { PostMessageService } from 'services';
import dayjs from 'dayjs';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_check.svg';
import useTimer from 'hooks/useTimer.hook';
import ApplyTooltip from './component/tooltip/ApplyTooltip';
import useVisibilityChange from 'hooks/useVisibilityChange.hook';
import { usePostMessage, useRoute } from 'hooks';

// TODO: 이벤트 상세 페이지 작업자 : 강위찬
const EventDetailPage = () => {
  const eventService = new EventService();
  const msgService = new PostMessageService();

  const navigate = useRoute();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const eventDetail = useEventQuery.useGetEventDetailQuery(eventId);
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
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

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
        navigate({ pathname: 'back' });
      });
    }
  }, [eventDetail.data, eventDetail.isLoading]);

  // handlers
  const onClickApply = async () => {
    await registerLinkHistory();
    await openModalEventLink(eventDetail.data!.eventApplyUrl);

    setIsLinkedThisTime(true);
  };

  const onClickApplyComplete = async () => {
    const result = await registerApplyHistory();
    result?.pointHistoryId && openToSnackbar('이벤트 참여완료 포인트를 획득했어요');
  };

  const onClickShare = async () => {
    const content = '[이벤트U] 세상의 모든 이벤트';
    const url = `${process.env.REACT_APP_DEEPLINK_SERVICE_URL}/event/${eventId}`;

    shareSheet({ message: [content, url].join('\n') });
  };

  /**
   * Menu
   */
  const onClickMenuAnchor = (ev: React.MouseEvent<HTMLElement, MouseEvent>) => {
    setMenuAnchor(ev.currentTarget);
  };
  const onClickModify = () => {
    const detail = eventDetail.data;

    if (!detail) {
      return openToSnackbar('이벤트를 불러오는 중이에요');
    }
    if (detail.eventApplicants > 0) {
      return openToSnackbar('사람들이 참여한 이벤트는 수정이 불가능해요');
    }
    if (detail.verifyYn === 'Y') {
      return openToSnackbar('검수가 완료된 이벤트는 수정할 수 없어요');
    }
    if (dayjs().diff(dayjs.unix(detail.registerDtm), 's') >= 60 * 60) {
      return openToSnackbar('작성 후 1시간 이내로만 수정이 가능해요');
    }

    const writeFormValues = eventService.convertEventDetailToFormValues(detail);
    navigate({
      pathname: 'eventWrite',
      option: { pathParams: { eventId }, state: { writeFormValues } },
    });
  };

  const onClickReport = () => {
    navigate({ pathname: 'eventReport', option: { pathParams: { eventId } } });
  };

  return (
    <Container.PageContainer>
      <Container.ContentContainer>
        {/* todo: header 수정 버튼 */}
        <div
          style={{ position: 'fixed', zIndex: 100, top: 0, right: 0, width: 64, height: 64 }}
          onClick={onClickMenuAnchor}
        />
        <Menu open={!!menuAnchor} anchorEl={menuAnchor} onClose={() => setMenuAnchor(null)}>
          <MenuItem onClick={onClickModify}>수정하기</MenuItem>
          <MenuItem onClick={onClickReport}>신고하기</MenuItem>
        </Menu>
        <AspectRatioImage
          src={imgSrc}
          ratio={{ x: 360, y: 400 }}
          isLoading={eventDetail.isLoading}
        />
        <InfoBanner eventDetail={eventDetail.data} isLoading={eventDetail.isLoading} />
        <EventDetailStack divider={<Divider />}>
          <Title eventDetail={eventDetail.data} isLoading={eventDetail.isLoading} />
          <Content eventDetail={eventDetail.data} isLoading={eventDetail.isLoading} />
          <Profile
            member={{ memberId: 1, profileImageUrl: '', profileName: '작성자' }}
            isLoading={eventDetail.isLoading}
          />
        </EventDetailStack>
      </Container.ContentContainer>
      <Container.FooterContainer>
        <EventUIconBtn onClick={onClickShare} outline style={{ width: 56, height: 56 }}>
          <ShareIcon />
        </EventUIconBtn>
        <ApplyTooltip open={isTooltipOpen}>
          <EventUBtn
            disabled={!isLinked || isApplied}
            onClick={onClickApplyComplete}
            buttontype="primaryOutline"
            fullWidth>
            참여완료
            {isApplied && <CheckIcon width={20} height={20} />}
          </EventUBtn>
        </ApplyTooltip>
        <EventUBtn
          disabled={!eventDetail.data}
          onClick={onClickApply}
          buttontype="primaryFilled"
          fullWidth>
          참여하기
        </EventUBtn>
      </Container.FooterContainer>
    </Container.PageContainer>
  );
};

export default EventDetailPage;
