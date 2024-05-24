import useEventQuery from 'queries/useEventQuery';
import { useNavigate, useParams } from 'react-router-dom';
import * as Container from './component/Container';
import { EventUBtn, EventUIconBtn } from 'components';
import { Divider } from '@mui/material';
import { EventDetailStack } from './component/Stack';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { EventWriteService } from 'services/eventWriteService';
import InfoBanner from './component/content/InfoBanner';
import { imgSrc } from 'constants/eventDetail';
import Title from './component/content/Title';
import Content from './component/content/Content';
import Profile from './component/content/Profile';
import { ReactComponent as ShareIcon } from 'assets/icons/secondary_ico_share.svg';
import { snackbarStore } from 'stores';
import { useEffect } from 'react';
import useDetailModal from './component/modal/useDetailModal.hook';
import { PostMessageService } from 'services';
import dayjs from 'dayjs';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_check.svg';

// TODO: 이벤트 상세 페이지 작업자 : 강위찬
const EventDetailPage = () => {
  const eventWriteService = new EventWriteService();

  const navigate = useNavigate();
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
  const { openAlertNotFound } = useDetailModal(new PostMessageService());

  const onClickModify = () => {
    const detail = eventDetail.data;

    if (!detail) {
      openToSnackbar('이벤트를 불러오는 중이에요');
      return;
    }
    if (detail.eventApplicants > 0) {
      openToSnackbar('사람들이 참여한 이벤트는 수정이 불가능해요');
      return;
    }
    if (detail.verifyYn === 'Y') {
      openToSnackbar('검수가 완료된 이벤트는 수정할 수 없어요');
      return;
    }
    if (dayjs().diff(dayjs.unix(detail.registerDtm), 's') >= 60 * 60) {
      openToSnackbar('작성 후 1시간 이내로만 수정이 가능해요');
      return;
    }

    const writeFormValues = eventWriteService.convertEventDetailToFormValues(detail);
    navigate(`/event/${eventId}/write`, { state: { writeFormValues } });
  };

  const onClickApply = async () => {
    await registerLinkHistory();
  };

  const onClickApplyComplete = async () => {
    await registerApplyHistory();
  };

  const onClickShare = async () => {
    alert('sharesheet 호출');
  };

  useEffect(() => {
    if (!eventDetail.isLoading && !eventDetail.data) {
      openAlertNotFound().then(() => {
        navigate(-1);
      });
    }
  }, [eventDetail.isLoading]);

  return (
    <Container.PageContainer>
      <Container.ContentContainer>
        {/* todo: header 수정 버튼 */}
        <div
          style={{ position: 'fixed', zIndex: 100, top: 0, right: 0, width: 128, height: 128 }}
          onClick={onClickModify}
        />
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
        <EventUBtn
          disabled={
            !eventLinkHistory.data ||
            !eventApplyHistory.data ||
            eventLinkHistory.data.length === 0 ||
            eventApplyHistory.data.length > 0
          }
          onClick={onClickApplyComplete}
          buttontype="primaryOutline"
          fullWidth>
          참여완료
          {!!eventApplyHistory.data && eventApplyHistory.data.length > 0 && (
            <CheckIcon width={20} height={20} />
          )}
        </EventUBtn>
        <EventUBtn onClick={onClickApply} buttontype="primaryFilled" fullWidth>
          참여하기
        </EventUBtn>
      </Container.FooterContainer>
    </Container.PageContainer>
  );
};

export default EventDetailPage;
