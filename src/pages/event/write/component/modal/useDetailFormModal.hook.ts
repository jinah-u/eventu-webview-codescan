import { eventUColor } from 'constants/colors';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { Event } from 'types/event';
import { dateTimeUtils } from 'utils';

const useDetailFormModal = (service: PostMessageService) => {
  const { openSelect, openDatePicker, openConfirm, openAlert } = useModal(service);

  /**
   * Selects
   */
  const openSelectEventApplyTypeId = async (options: Event.ApplyType[], value?: number) => {
    const selectOptions = options.map(e => e.label);
    const selectedOption = options.find(e => e.value === value)?.label;

    const result = await openSelect({ selectOptions, selectedOption });
    const foundValue = options.find(e => e.label === result)?.value;

    return !!foundValue && foundValue;
  };

  /**
   * DatePickers
   */
  const openPickerEventStartDt = async (dateString?: string) => {
    const result = await openDatePicker({
      value: dateString ? dateTimeUtils.dashedYYYYMMDD(dateString) : undefined,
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

  const openPickerEventEndDt = async (dateString?: string) => {
    const result = await openDatePicker({
      value: dateString ? dateTimeUtils.dashedYYYYMMDD(dateString) : undefined,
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

  const openPickerAnnouncementDt = async (dateString?: string) => {
    const result = await openDatePicker({
      value: dateString ? dateTimeUtils.dashedYYYYMMDD(dateString) : undefined,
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
  const openConfirmOnBackPress = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '잠깐! 작성 중인 내용이 있어요' }],
        description: [
          { content: '임시 저장하지 않고 화면을 벗어나면 지금까지 작성한 내용이 사라져요' },
        ],
        btns: [
          { title: '머무르기', btnType: 'primaryOutline' },
          { title: '나가기', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm('임시 저장하지 않고 화면을 벗어나면 지금까지 작성한 내용이 사라져요');
    }
  };

  const openConfirmRegister = async () => {
    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: '이벤트 글을 등록하시겠어요?' }],
        description: [
          { content: '이벤트가 등록되면 정보 사실 확인 후 빠른 시일 내로 포인트가 지급돼요' },
          {
            content: '* 한 번 등록된 게시물은 삭제가 어려워요.\n단, 1시간 이내로 수정은 가능해요',
            color: eventUColor.red50,
          },
        ],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '확인', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm('이벤트 글을 등록하시겠어요?');
    }
  };

  const openAlertRegisterComplete = async () => {
    if (service.isWebView) {
      const result = await openAlert({
        title: [],
        description: [{ content: '' }, { content: '이벤트 등록이 완료되었어요!' }, { content: '' }],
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
        title: [],
        description: [{ content: '' }, { content: '이벤트 수정이 완료되었어요!' }, { content: '' }],
        btns: [{ title: '확인', btnType: 'primaryFilled' }],
      });

      return result === 'pressConfirm';
    } else {
      window.alert('이벤트 수정이 완료되었어요!');
      return true;
    }
  };

  const openConfirmEventWritePolicy = async () => {
    // todo 약관 조회
    const content = `제 1조 (목적)
본 이용약관은 ㈜데이터유니버스(이하“회사”)에서 제공하는 '휴대폰가족보호'(이하 “서비스”)서비스를 이용하는 자(이하 "이용자")와 회사 간의 권리, 의무 및 책임사항 등 기본적인 사항의 규정을 목적으로 합니다.
 
제 2조 (용어의 정의)
본 약관에서 사용되는 용어의 정의는 다음과 같습니다.
...`;

    if (service.isWebView) {
      const result = await openConfirm({
        title: [{ content: content }],
        description: [],
        btns: [
          { title: '취소', btnType: 'primaryOutline' },
          { title: '확인', btnType: 'primaryFilled' },
        ],
      });

      return result === 'pressConfirm';
    } else {
      return window.confirm(content);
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

  return {
    openSelectEventApplyTypeId,
    openPickerEventStartDt,
    openPickerEventEndDt,
    openPickerAnnouncementDt,
    openConfirmOnBackPress,
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openConfirmEventWritePolicy,
    openAlertError,
  };
};
export default useDetailFormModal;
