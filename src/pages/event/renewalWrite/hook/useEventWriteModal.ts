import { eventUColor } from 'constants/colors';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import Event from 'types/event';
import { dateTimeUtils } from 'utils';

const useDetailFormModal = (service: PostMessageService) => {
  const { logAnalyticsEvent } = usePostMessage(service);

  const { openSelect, openDatePicker: _openDatePicker, openConfirm, openAlert } = useModal(service);

  /**
   * Selects
   */
  const openSelectEventApplyTypeId = async (options: Event.ApplyType[], value: number) => {
    const selectOptions = ['선택', ...options.map(e => e.label)];
    const selectedOption = options.find(e => e.value === value)?.label;

    const result = await openSelect({ selectOptions, selectedOption });
    if (result === 'pressBackground') {
      return value;
    }

    const foundValue = options.find(e => e.label === result)?.value;
    return foundValue || 0;
  };

  /**
   * DatePicker
   */
  const openDatePicker = async ({
    selectedDate,
    enabledFromDate,
    enabledToDate,
  }: {
    selectedDate?: string;
    enabledFromDate?: string;
    enabledToDate?: string;
  }) => {
    const result = await _openDatePicker({
      value: selectedDate,
      enabledFromDate,
      enabledToDate,
      btns: [
        { title: '취소', btnType: 'primaryOutline' },
        { title: '확인', btnType: 'primaryFilled' },
      ],
    });

    if (['pressCancel', 'pressBackground'].includes(result)) {
      return false;
    }

    return dateTimeUtils.YYYYMMDD(result);
  };

  /**
   * Confirm, Alerts
   */
  const openConfirmOnBackPress = async (isNew: boolean) => {
    // 등록
    if (isNew) {
      if (service.isWebView) {
        const result = await openConfirm({
          title: [{ content: '잠깐만요! 입력 중인 내용이 있어요' }],
          description: [
            {
              content:
                '지금 나가면 이벤트 등록이 중단되고,\n다른 사람이 먼저 등록할 수 있어요.\n정말 나가시겠어요?',
            },
            {
              content: '*입력 내용은 자동 임시저장됩니다.',
              highlightWord: '자동 임시저장',
              highlightColor: eventUColor.red50,
              color: eventUColor.red50,
            },
          ],
          btns: [
            { title: '머무르기', btnType: 'primaryOutline' },
            { title: '나가기', btnType: 'primaryFilled' },
          ],
        });

        return result === 'pressConfirm';
      } else {
        return window.confirm(
          '지금 나가면 이벤트 등록이 중단되고, 다른 사람이 먼저 등록할 수 있어요. 정말 나가시겠어요?',
        );
      }
    }
    // 수정
    else {
      if (service.isWebView) {
        const result = await openConfirm({
          title: [{ content: '이벤트 수정을 그만할까요?' }],
          description: [{ content: '변경된 내용은 저장되지 않아요' }],
          btns: [
            { title: '계속 수정하기', btnType: 'primaryOutline' },
            { title: '그만하기', btnType: 'primaryFilled' },
          ],
        });

        return result === 'pressConfirm';
      } else {
        return window.confirm('이벤트 수정을 그만할까요?');
      }
    }
  };

  const openConfirmRegister = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '이벤트 글을 등록하시겠어요?' }],
        description: [
          { content: '이벤트가 등록되면 정보 사실 확인 후 빠른 시일 내로 포인트가 적립돼요' },
          {
            content: '*한 번 등록된 이벤트는 삭제가 어려워요\n단, 1시간 이내로 수정은 가능해요',
            color: eventUColor.red50,
          },
        ],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '등록하기', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm('이벤트 글을 등록하시겠어요?');
    }
  };

  const openAlertRegisterComplete = async () => {
    //firebase analytics 이벤트등록완료팝업 발생시
    logAnalyticsEvent({ eventName: 'event_view_registercomplete_popup' });

    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '이벤트 등록이 완료되었어요!' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트 등록이 완료되었어요!');
      return true;
    }
  };

  const openConfirmModify = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '이벤트 수정을 완료하시겠어요?' }],
        description: [],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '확인', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm('이벤트 글을 수정하시겠어요?');
    }
  };

  const openAlertModifyComplete = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '이벤트 수정이 완료되었어요!' }],
        description: [],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트 수정이 완료되었어요!');
      return true;
    }
  };

  const openAlertError = async (message: string) => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [],
        description: [{ content: message }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert(message);
      return true;
    }
  };

  const openFirstEventWrite = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '처음 이벤트를 등록하시는군요?' }],
        imgUrl: 'coin2',
        description: [
          {
            content: '감사의 선물로\n2배 더 적립해 드려요',
            highlightWord: '2배',
            highlightColor: eventUColor.brand50,
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('처음 이벤트를 등록하시는군요?\n감사의 선물로 2배 더 적립해 드려요');
      return true;
    }
  };

  const openWeekendEventWrite = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [{ content: '주말에도 이벤트유와 함께!' }],
        imgUrl: 'coin2',
        description: [
          {
            content: '50P 추가 적립해 드려요',
            highlightWord: '50P',
            highlightColor: eventUColor.brand50,
          },
        ],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('처음 이벤트를 등록하시는군요?\n감사의 선물로 2배 더 적립해 드려요');
      return true;
    }
  };

  return {
    openSelectEventApplyTypeId,
    openDatePicker,
    openConfirmOnBackPress,
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openAlertError,
    openFirstEventWrite,
    openWeekendEventWrite,
  };
};
export default useDetailFormModal;
