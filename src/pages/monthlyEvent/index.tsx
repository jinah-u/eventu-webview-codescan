import { Container, styled } from '@mui/material';
import { EventUBtn, ExplainFooter } from 'components';
import { useApplyMonthlyEvent, useGetMonthlyEvent } from '../../queries/useMonthlyEventQuery';
import { useParams } from 'react-router-dom';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { MODAL } from '../../constants/monthlyEvent';
import { eventUColor } from '../../constants/colors';
import { MonthlyEventResponse } from 'types/monthlyEvent';

const EventImage = styled('img')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const ButtonWrapper = styled(Container)(({ theme }) => ({
  position: 'fixed',
  bottom: '0',
  padding: '4px 20px 20px 20px  !important',
  width: '100%',
  backgroundColor: 'white',
}));

const TextContainer = styled('div')`
  padding: 20px 20px 100px 20px;
`;

interface Params {
  eventId?: number;
  status?: 'inprogress' | 'upcoming' | 'expired';
  applicantId?: number;
}

const MonthlyEvent = () => {
  const messageService = new PostMessageService();
  const { eventId = 0, status = 'inprogress', applicantId = 0 } = useParams() as Params;
  const { data: event, isLoading } = useGetMonthlyEvent(status, Number(eventId));
  const apply = useApplyMonthlyEvent();
  const { openAlert } = useModal(messageService);

  const openApplyCompleteModal = async () => {
    if (!messageService.isWebView) {
      alert('이벤트 응모 완료!');
    } else {
      await openAlert({
        title: [{ content: '이벤트 응모 완료!' }],
        description: [...MODAL.APPLY_COMPLETE_DESC],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });
    }
  };

  const handleApply = (eventId: number) => {
    apply
      .mutateAsync(eventId)
      .then(async response => {
        await openApplyCompleteModal();
        messageService.postMessage({ type: 'close-page', payload: {} });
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
        <TextContainer>
          <ExplainFooter
            title="이벤트U 유의사항"
            contents={[
              <>응모 당첨은 1개의 이벤트에서 회원당 1회만 가능하며, 중복 응모 불가합니다.</>,
              <>
                본인 인증 및 응모 완료한 회원 대상으로 추첨을 진행하며, 프로그램을 통해 랜덤하게
                선정 됩니다.
              </>,
              <>
                당첨된 회원에게 이벤트U 채널(카카오톡, LMS 등)을 통해 개별 연락되며 지난
                이벤트에서도 확인 할 수 있습니다.
              </>,
              <>
                회원정보 불일치, 부당한 방법으로 응모한 경우 당첨 취소 및 추후 응모에 불이익을 받을
                수 있습니다.
              </>,
              <>경품은 당첨 후 1주일 내에 당첨 확인 및 회신을 하지 않을 경우 당첨이 취소됩니다.</>,
              <>상품 수령 후 회원 과실 또는 단순 변심으로 인한 수취 거절 및 교환은 불가합니다.</>,
              <>당첨 후 회원 탈퇴한 회원은 당첨이 자동 취소 됩니다.</>,
              <>
                개인정보 누락 및 오 기입, 핸드폰 해지/정지/번호 변경으로 인한 당첨 취소에 대한
                책임은 당첨자에게 있습니다.
              </>,
              <>경품은 다른 상품으로 교환 및 환불 불가합니다.</>,
              <>배송지 입력 기한 내에 배송지를 입력하지 않은 경우 자동으로 당첨이 취소됩니다.</>,
              <>배송지 오 기입으로 인해 경품을 수령받지 못한 경우 재발송이 불가합니다.</>,
              <>당첨자가 당첨 포기를 원하는 경우, 당첨 및 경품에 대한 권리는 자동 소멸됩니다.</>,
              <>본 이벤트는 당사 사정에 따라 사전 고지 없이 변경 또는 종료될 수 있습니다.</>,
            ]}
          />
        </TextContainer>
        <ButtonWrapper fixed>{renderBtn(event.result)}</ButtonWrapper>
      </Container>
    )
  );
};

export default MonthlyEvent;
