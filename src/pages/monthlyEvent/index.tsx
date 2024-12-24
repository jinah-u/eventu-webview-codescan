import { Container, styled } from '@mui/material';
import { EventUBtn, ExplainFooter } from 'components';
import {
  useApplyMonthlyEvent,
  useConfirmMonthlyEvent,
  useGetMonthlyEvent,
  useGetMyEventAddress,
  useGetMyMonthlyEvent,
} from 'queries/useMonthlyEventQuery';
import { useParams } from 'react-router-dom';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import { eventUColor } from 'constants/colors';
import { MonthlyEvent as MonthlyEventType } from 'types';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { useEffect } from 'react';

const EventImage = styled('img')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const ButtonWrapper = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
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
  const { logAnalyticsEvent } = usePostMessage(messageService);

  const navigate = useCustomNavigate();
  const { eventId = 0, status = 'inprogress' } = useParams() as Params;
  const {
    data: event,
    refetch: refetchEvent,
    isLoading,
  } = useGetMonthlyEvent(status, Number(eventId));
  const { data: myEvent, refetch: refetchMyEvent } = useGetMyMonthlyEvent(Number(eventId));
  const { data: winingAddress } = useGetMyEventAddress(myEvent?.result?.applicantId);
  const confirmEvent = useConfirmMonthlyEvent();
  const apply = useApplyMonthlyEvent();
  const { openAlert, openApplyComplete } = useModal(messageService);

  //firebase analytics 매월진행되는 경품이벤트 페이지 도달 시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'monthlyEvent_view_list' });
  }, []);

  const openApplyCompleteModal = async () => {
    //firebase analytics 매월진행되는 경품이벤트- 경품이벤트에서 이벤트 응모완료 팝업 발생 시
    logAnalyticsEvent({ eventName: 'monthlyEvent_view_applycomplete_popup' });

    if (!messageService.isWebView) {
      alert('이벤트 응모 완료!');
    } else {
      await openApplyComplete();
    }

    messageService.postMessage({
      type: 'open-marketing-push',
      payload: {
        title: '다음 달 경품 이벤트 소식을 알려드려요!',
        subTitle: '놓치면 아쉬운 신규 이벤트와 혜택을 푸시로 받아보세요',
        imgType: 1,
      },
    });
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

  const handleConfirmed = (applicantId: number) => {
    confirmEvent.mutateAsync(applicantId).then(async reponse => {
      if (reponse.result.winningYn === 'Y') {
        //firebase analytics 매월진행되는 경품이벤트- 당첨 성공팝업 발생시
        logAnalyticsEvent({ eventName: 'monthlyEvent_view_win_popup' });

        if (!messageService.isWebView) {
          alert('축하합니다.');
        } else {
          await openAlert({
            title: [{ content: '축하합니다!' }],
            description: [
              { content: `‘${event?.result.eventNm}’  당첨!` },
              { content: '* 경품 발송을 위해 정보를 꼭 입력해주세요', color: eventUColor.red50 },
            ],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        }

        refetchEvent().finally(async () => {
          await refetchMyEvent();
        });

        myEvent?.result.eventId &&
          navigate(`/monthly-event/winning/address/${myEvent?.result.applicantId}/edit`);
      } else {
        //firebase analytics 매월진행되는 경품이벤트- 당첨 실패팝업 발생시
        logAnalyticsEvent({ eventName: 'monthlyEvent_view_fail_popup' });

        if (!messageService.isWebView) {
          alert('아쉽게도 당첨되지 않았어요');
        } else {
          await openAlert({
            title: [{ content: '아쉽게도 당첨되지 않았어요' }],
            description: [
              { content: `다음 경품 이벤트를 응모해보세요` },
              { content: '*응모한 이벤트의 당첨 결과를 꼭 확인해주세요', color: eventUColor.red50 },
            ],
            btns: [{ title: '확인', btnType: 'primaryFilled' }],
          });
        }

        refetchEvent().finally(async () => {
          await refetchMyEvent();
          messageService.postMessage({ type: 'close-page', payload: {} });
        });
      }
    });
  };

  const renderBtn = (_event: MonthlyEventType.Response) => {
    let isActive = true;
    let label = '응모하기';
    let event = () => {};

    if (_event.applicantYn !== 'Y') {
      isActive = true;
      label = '응모하기';
      event = () => {
        //firebase analytics 매월진행되는 경품이벤트- 경품이벤트에서 [응모하기] 버튼 클릭시
        logAnalyticsEvent({ eventName: 'monthlyEvent_click_apply' });

        handleApply(_event.eventId);
      };
    } else {
      isActive = false;
      label = '응모완료';
    }

    const _myEvent = myEvent?.result;
    if (
      !!_myEvent &&
      dayjs.unix(_myEvent.resultAnnounceDtm).isBefore(dayjs()) &&
      dayjs.unix(_myEvent.eventEndDtm).isAfter(dayjs())
    ) {
      if (_myEvent.confirmYn === 'Y') {
        if (_myEvent.winningYn === 'Y') {
          label = '당첨 정보 입력';
          isActive = true;
          event = () => {
            if (!!winingAddress?.result.postNum) {
              navigate(`/monthly-event/winning/address/${_myEvent.applicantId}`);
            } else {
              navigate(`/monthly-event/winning/address/${_myEvent.applicantId}/edit`);
            }
          };
        } else {
          label = '다음 기회에';
          isActive = false;
        }
      } else {
        label = '당첨결과';
        isActive = true;
        event = () => {
          handleConfirmed(_myEvent.applicantId);
        };
      }
    } else if (dayjs.unix(_event.eventApplyEndDtm).isBefore(dayjs())) {
      label = '응모마감';
      isActive = false;
    }

    return (
      <EventUBtn fullWidth buttontype="primaryFilled" onClick={event} disabled={!isActive}>
        {label}
      </EventUBtn>
    );
  };

  /*useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    if (event?.result) {
      const remainTime = dayjs.unix(event?.result.eventApplyEndDtm).diff(dayjs(), 'second');
      if (remainTime > 0) {
        timeoutId = setTimeout(
          () => {
            messageService.postMessage({ type: 'close-page', payload: {} });
          },
          (remainTime + 2) * 1000,
        );
      }
    }

    return () => {
      timeoutId && clearTimeout(timeoutId);
    };
  }, [event?.result]);*/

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
              <>
                응모 당첨은 1개의 이벤트에서 회원당 1회만 무료로 응모 가능하며, 중복 응모
                불가합니다.
              </>,
              <>
                본인 인증 및 응모 완료한 회원 대상으로 추첨을 진행하며, 프로그램을 통해 랜덤하게
                선정 됩니다.
              </>,
              <>당첨 여부는 앱 내에서 당첨 사실을 확인 할 수 있습니다.</>,
              /*<>
                당첨된 회원에게 이벤트U 채널(카카오톡, LMS 등)을 통해 개별 연락되며 앱 내에서 당첨
                사실을 확인 할 수 있습니다.
              </>,*/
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
              <>본 이벤트는 Google 및 Apple과 무관하며, 해당 이벤트의 후원사가 아닙니다.</>,
            ]}
          />
        </TextContainer>
        <ButtonWrapper fixed>{renderBtn(event.result)}</ButtonWrapper>
      </Container>
    )
  );
};

export default MonthlyEvent;
