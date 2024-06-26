import { Container, styled } from '@mui/material';
import { EventUBtn } from 'components';
import { useApplyMonthlyEvent, useGetMonthlyEvent } from '../../queries/useMonthlyEventQuery';
import { useNavigate, useParams } from 'react-router-dom';
import { useModal, useRoute } from 'hooks';
import { PostMessageService } from 'services';
import { MODAL } from '../../constants/monthlyEvent';
import { eventUColor } from '../../constants/colors';
import dayjs from 'dayjs';
import { MonthlyEventResponse } from 'types/monthlyEvent';

const EventImage = styled('img')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const ButtonWrapper = styled(Container)(({ theme }) => ({
  position: 'fixed',
  bottom: '0',
  padding: '4px 20px !important',
  width: '100%',
  backgroundColor: 'white',
}));

interface Params {
  eventId?: number;
  status?: 'inprogress' | 'upcoming' | 'expired';
  applicantId?: number;
}

const messageService = new PostMessageService();

const MonthlyEvent = () => {
  const { eventId = 0, status = 'inprogress', applicantId = 0 } = useParams() as Params;
  const { data: event, isLoading } = useGetMonthlyEvent(status, Number(eventId));
  // const {data: myEventAddress} = useGetMyEventAddress(applicantId);
  const apply = useApplyMonthlyEvent();
  const { openAlert } = useModal(messageService);

  // const navigator = useNavigate();
  const navigate = useRoute();

  const openApplyCompleteModal = async () => {
    if (!messageService.isWebView) {
      alert('이벤트 응모 완료!');
    } else {
      await openAlert({
        title: [{ content: '이벤트 응모 완료!' }],
        description: MODAL.APPLY_COMPLETE_DESC,
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });
    }
  };

  const handleApply = (eventId: number) => {
    apply
      .mutateAsync(eventId)
      .then(async response => {
        await openApplyCompleteModal();
        navigate({ pathname: 'back' });
      })
      .catch(async reason => {
        const errorMsg = reason?.response.data.messages.at(0);
        if (!messageService.isWebView) {
          alert(errorMsg);
        } else {
          await openAlert({
            title: [],
            description: [{ content: errorMsg, color: eventUColor.red50 }],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        }
      });
  };

  const renderBtn = (_event: MonthlyEventResponse) => {
    // const isAfterApplyDt = dayjs().isAfter(dayjs(_event.eventApplyEndDtm * 1000));
    const isApply = _event.applicantYn === 'Y';
    return (
      <EventUBtn
        fullWidth
        buttontype="primaryFilled"
        onClick={() => _event && handleApply(_event.eventId)}
        disabled={isApply}>
        {_event.applicantYn === 'Y' ? '응모완료' : '응모하기'}
      </EventUBtn>
    );
  };

  return (
    !isLoading &&
    event?.result && (
      <Container fixed>
        <EventImage src={event.result.mainImgUrl} alt="월간이벤트 상세 이미지1" />
        <EventImage src={event.result.detailImgUrl} alt="월간이벤트 상세 이미지2" />
        <ButtonWrapper fixed>{renderBtn(event.result)}</ButtonWrapper>
      </Container>
    )
  );
};

export default MonthlyEvent;
